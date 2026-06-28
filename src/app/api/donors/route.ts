import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const donors = await prisma.donor.findMany({
      include: {
        donations: {
          orderBy: {
            donationDate: "desc",
          },
        },
      },
    });

    return Response.json(donors);
  } catch (error) {
    console.error("GET /api/donors error:", error);

    return Response.json(
      { error: "Failed to fetch donors" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const donor = await prisma.donor.create({
      data: {
        name: body.name,
        age: Number(body.age),
        gender: body.gender,
        bloodType: body.bloodType,
        phone: body.phone,
        address: body.address,
      },
    });

    return Response.json(donor);
  } catch (error) {
    console.error("POST /api/donors error:", error);

    return Response.json(
      { error: "Failed to create donor" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const donor = await prisma.donor.update({
      where: {
        id: Number(body.id),
      },
      data: {
        name: body.name,
        age: Number(body.age),
        gender: body.gender,
        bloodType: body.bloodType,
        phone: body.phone,
        address: body.address,
      },
    });

    return Response.json(donor);
  } catch (error) {
    console.error("PUT /api/donors error:", error);

    return Response.json(
      { error: "Failed to update donor" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    await prisma.donor.delete({
      where: {
        id: Number(body.id),
      },
    });

    return Response.json({
      message: "Donor deleted successfully",
    });
  } catch (error) {
    console.error("DELETE /api/donors error:", error);

    return Response.json(
      { error: "Failed to delete donor" },
      { status: 500 }
    );
  }
}