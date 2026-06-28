import { prisma } from "@/lib/prisma";

export async function GET() {
  const donations = await prisma.donation.findMany({
    include: {
      donor: true,
    },
    orderBy: {
      donationDate: "desc",
    },
    take:100,
  });

  return Response.json(donations);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const donor = await prisma.donor.findUnique({
      where: {
        id: Number(body.donorId),
      },
    });

    if (!donor) {
      return Response.json(
        { error: "Donor not found" },
        { status: 404 }
      );
    }

    const donation = await prisma.donation.create({
      data: {
        donorId: Number(body.donorId),
        donationDate: new Date(body.donationDate),
        units: Number(body.units),
      },
    });

    // Update Inventory Automatically

    await prisma.inventory.upsert({
      where: {
        bloodType: donor.bloodType,
      },

      update: {
        units: {
          increment: Number(body.units),
        },
      },

      create: {
        bloodType: donor.bloodType,
        units: Number(body.units),
      },
    });

    return Response.json(donation);
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Failed to record donation",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await prisma.donation.delete({
    where: {
      id: Number(body.id),
    },
  });

  return Response.json({
    message: "Donation deleted successfully",
  });
}