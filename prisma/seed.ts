import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import csv from "csv-parser";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

type CsvDonor = {
  donor_id?: string;
  name?: string;
  email?: string;
  password?: string;
  contact_number?: string;
  city?: string;
  blood_group?: string;
  availability?: string;
  months_since_first_donation?: string;
  number_of_donation?: string;
  pints_donated?: string;
  created_at?: string;
};

function readCSV(filePath: string): Promise<CsvDonor[]> {
  return new Promise((resolve, reject) => {
    const rows: CsvDonor[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => rows.push(row))
      .on("end", () => resolve(rows))
      .on("error", (error) => reject(error));
  });
}

async function main() {
  try {
    console.log("🌱 Starting seed...");

    const csvPath = path.join(process.cwd(), "prisma", "donors.csv");
    const rows = await readCSV(csvPath);

    console.log(`📄 Found ${rows.length} donors in CSV`);

    // Clear old data
    await prisma.donation.deleteMany();
    await prisma.inventory.deleteMany();
    await prisma.donor.deleteMany();

    console.log("🧹 Old donor, donation, inventory data cleared");

    const inventoryMap: Record<string, number> = {};

    for (const row of rows) {
      const donor = await prisma.donor.create({
        data: {
          name: row.name?.trim() || "Unknown Donor",

          age: faker.number.int({
            min: 18,
            max: 60,
          }),

          gender: faker.helpers.arrayElement(["Male", "Female"]),

          bloodType: row.blood_group?.trim() || "O+",

          phone: row.contact_number?.replace(/\s/g, "") || "",

          address: row.city?.trim() || "Unknown City",

          email: row.email?.trim() || faker.internet.email(),

          availability: row.availability?.trim() || "Yes",

          totalDonations: Number(row.number_of_donation) || 0,

          totalPintsDonated: Number(row.pints_donated) || 0,
        },
      });

      // Decide how many donation records to create
      let donationCount = Number(row.number_of_donation);

      // If CSV doesn't have a valid count, generate one
      if (!donationCount || donationCount < 0) {
        donationCount = faker.number.int({ min: 0, max: 6 });
      }

      // Keep project manageable
      donationCount = Math.min(donationCount, 10);

      // Create synthetic donation history
      for (let i = 0; i < donationCount; i++) {
        const monthsAgo = faker.number.int({ min: 0, max: 36 });
        const daysAgo = faker.number.int({ min: 0, max: 27 });

        const donationDate = new Date();
        donationDate.setMonth(donationDate.getMonth() - monthsAgo);
        donationDate.setDate(donationDate.getDate() - daysAgo);

        const units = faker.helpers.arrayElement([1, 1, 1, 2]);

        await prisma.donation.create({
          data: {
            donorId: donor.id,
            donationDate,
            units,
          },
        });

        if (!inventoryMap[donor.bloodType]) {
          inventoryMap[donor.bloodType] = 0;
        }

        inventoryMap[donor.bloodType] += units;
      }
    }

    // Create inventory rows
    const inventoryData = Object.entries(inventoryMap).map(
      ([bloodType, units]) => ({
        bloodType,
        units,
      })
    );

    if (inventoryData.length > 0) {
      await prisma.inventory.createMany({
        data: inventoryData,
      });
    }

    console.log("✅ Dataset imported successfully");
    console.log(`🩸 Inventory groups created: ${inventoryData.length}`);
    console.log("🎉 Seed completed");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main();