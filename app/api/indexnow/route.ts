import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { urls } = body;

    if (!Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json(
        { error: "Invalid request. 'urls' must be a non-empty array of absolute URLs." },
        { status: 400 }
      );
    }

    // Host domain and IndexNow credentials
    const host = "theemblm.com";
    const key = "emblmkey2026indexnow";
    const keyLocation = `https://${host}/${key}.txt`;

    // Global IndexNow submission endpoint
    const indexNowEndpoint = "https://api.indexnow.org/indexnow";

    const payload = {
      host,
      key,
      keyLocation,
      urlList: urls,
    };

    const response = await fetch(indexNowEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return NextResponse.json({
        success: true,
        message: `Successfully submitted ${urls.length} URL(s) to IndexNow.`,
      });
    } else {
      const errorText = await response.text();
      return NextResponse.json(
        {
          success: false,
          error: `IndexNow API returned status ${response.status}: ${errorText}`,
        },
        { status: response.status }
      );
    }
  } catch (error: any) {
    console.error("IndexNow Submission Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during IndexNow submission: " + error.message },
      { status: 500 }
    );
  }
}
