
exports.handler = async () => {
  const API_KEY = process.env.API_FOOTBALL_KEY;

  if (!API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "API key not found" })
    };
  }

  const leagues = [
    { id: 39, name: "Premier League" },
    { id: 140, name: "La Liga" },
    { id: 135, name: "Serie A" },
    { id: 78, name: "Bundesliga" }
  ];

  const season = 2024;

  try {
    const results = await Promise.all(
      leagues.map(async (league) => {
        const response = await fetch(
          `https://v3.football.api-sports.io/standings?league=${league.id}&season=${season}`,
          {
            headers: {
              "x-apisports-key": API_KEY
            }
          }
        );

        const data = await response.json();

        return {
          league: league.name,
          leagueId: league.id,
          standings:
            data.response?.[0]?.league?.standings?.[0] || [],
          error: data.errors || null
        };
      })
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        season,
        standings: results
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Failed to fetch standings"
      })
    };
  }
};

