import { getServerSession } from "next-auth/next";
import { authOptions } from "../../../../lib/auth";
import axios from "axios";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const headers = {
    Authorization: `Bearer ${session.accessToken}`,
  };

  try {
    const [labelsResp, filtersResp] = await Promise.all([
      axios.get("https://gmail.googleapis.com/gmail/v1/users/me/labels", { headers }),
      axios.get("https://gmail.googleapis.com/gmail/v1/users/me/settings/filters", { headers }),
    ]);

    return new Response(
      JSON.stringify({
        labels: labelsResp.data,
        filters: filtersResp.data,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.response?.data || err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
