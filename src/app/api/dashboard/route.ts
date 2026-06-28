import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const totalDonors = await prisma.donor.count();

    const totalDonations = await prisma.donation.count();

    return Response.json({
      totalDonors,
      totalDonations,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Failed to load dashboard",
      },
      {
        status: 500,
      }
    );
  }
}