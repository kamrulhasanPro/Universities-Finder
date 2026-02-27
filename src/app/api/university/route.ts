import { dbConnect } from "@/lib/dbConnect";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const universities = await dbConnect("universities");
    const params = req.nextUrl.searchParams;

    // build query object
    // using `any` here because the shape of the query object is built dynamically
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: any = {};

    // support looking up a single document by its MongoDB _id
    const id = params.get("id");
    if (id) {
      // if `id` is provided we bypass all of the other filters and perform a
      // findOne. this mirrors the user request: click the details button,
      // send the `_id` and return that single university record.
      const { ObjectId } = await import("mongodb");
      let doc = null;
      try {
        doc = await universities.findOne({ _id: new ObjectId(id) });
      } catch {
        // invalid ObjectId, leave doc null
      }

      const result = doc
        ? [{ ...doc, _id: doc._id?.toString?.() || doc._id }]
        : [];
      return NextResponse.json({
        message: "University Get Api",
        status: 200,
        result,
      });
    }

    const region = params.get("region");
    const ranking = params.get("ranking");
    const sort = params.get("sort");
    const minRange = params.get("minRange");
    const maxRange = params.get("maxRange");
    const search = params.get("search");

    if (region && region !== "all") {
      query.region = { $regex: new RegExp(`^${region}$`, "i") };
    }

    if (ranking && ranking !== "all") {
      const n = parseInt(ranking, 10);
      if (!isNaN(n)) {
        query.ranking = { $lte: n };
      }
    }

    if (minRange) {
      const n = parseInt(minRange, 10);
      if (!isNaN(n)) {
        query.tuitionFee = query.tuitionFee || {};
        query.tuitionFee.$gte = n;
      }
    }

    if (maxRange) {
      const n = parseInt(maxRange, 10);
      if (!isNaN(n)) {
        query.tuitionFee = query.tuitionFee || {};
        query.tuitionFee.$lte = n;
      }
    }

    if (search) {
      const regex = { $regex: search, $options: "i" };
      query.$or = [{ name: regex }, { country: regex }, { city: regex }];
    }

    // build sort object
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sortObj: any = {};
    if (sort) {
      switch (sort) {
        case "establish":
          sortObj.establishedYear = 1;
          break;
        case "ranking":
        case "tuitionFee":
        case "name":
          sortObj[sort] = 1;
          break;
        default:
          break;
      }
    }

    let cursor = universities.find(query);
    if (Object.keys(sortObj).length) {
      cursor = cursor.sort(sortObj);
    }

    // pagination support
    const limitParam = params.get("limit");
    const skipParam = params.get("skip");
    if (skipParam) {
      const n = parseInt(skipParam, 10);
      if (!isNaN(n)) {
        cursor = cursor.skip(n);
      }
    }
    if (limitParam) {
      const n = parseInt(limitParam, 10);
      if (!isNaN(n)) {
        cursor = cursor.limit(n);
      }
    }

    let result = await cursor.toArray();

    // convert Mongo ObjectId to string for the client
    result = result.map((u: any) => ({
      ...u,
      _id: u._id?.toString?.() || u._id,
    }));

    return NextResponse.json({
      message: "University Get Api",
      status: 200,
      result,
    });
  } catch (err: any) {
    console.error("GET /api/university error", err);
    return NextResponse.json(
      {
        message: "Failed to fetch universities",
        error: err.message || String(err),
        status: 500,
      },
      { status: 500 },
    );
  }
}

// export async function POST(req: NextRequest) {
//   try {
//     const universities = await dbConnect("universities");
//     const body = (await req.json()) as University[];

//     const result = await universities.insertMany(body);

//     return NextResponse.json({
//       message: "Post Api",
//       result,
//     });
//   } catch (err: any) {
//     console.error("POST /api/university error", err);
//     return NextResponse.json(
//       {
//         message: "Failed to create universities",
//         error: err.message || String(err),
//         status: 500,
//       },
//       { status: 500 },
//     );
//   }
// }
