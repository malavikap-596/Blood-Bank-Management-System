import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const donations = await prisma.donation.findMany({
      include: {
        donor: true,
      },
    });

    const inventoryMap: Record<string, number> = {};

    donations.forEach((donation) => {
      const bloodGroup = donation.donor.bloodType;

      if (!inventoryMap[bloodGroup]) {
        inventoryMap[bloodGroup] = 0;
      }

      inventoryMap[bloodGroup] += donation.units;
    });

    const inventory = Object.entries(
      inventoryMap
    ).map(([bloodGroup, units]) => ({
      bloodGroup,
      units,
    }));

    return Response.json(inventory);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to load inventory" },
      { status: 500 }
    );
  }
}