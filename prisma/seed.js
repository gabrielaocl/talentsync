/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient, UserRole } = require("@prisma/client");
const { randomBytes, scryptSync } = require("crypto");

const prisma = new PrismaClient();
const SALT_LENGTH = 16;
const KEY_LENGTH = 64;

function hashPassword(password) {
  const salt = randomBytes(SALT_LENGTH).toString("hex");
  const derived = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  const organization = await prisma.organization.upsert({
    where: { slug: "talentsync-solutions" },
    update: {},
    create: {
      name: "TalentSync Solutions",
      slug: "talentsync-solutions",
    },
  });

  await prisma.user.upsert({
    where: { email: "avery@talentsync.com" },
    update: {
      role: UserRole.ADMIN,
      organizationId: organization.id,
      passwordHash: hashPassword("Admin123!"),
    },
    create: {
      email: "avery@talentsync.com",
      name: "Avery Lawson",
      passwordHash: hashPassword("Admin123!"),
      role: UserRole.ADMIN,
      organizationId: organization.id,
    },
  });

  await prisma.user.upsert({
    where: { email: "jordan@talentsync.com" },
    update: {
      role: UserRole.RECRUITER,
      organizationId: organization.id,
      passwordHash: hashPassword("Recruiter123!"),
    },
    create: {
      email: "jordan@talentsync.com",
      name: "Jordan Lee",
      passwordHash: hashPassword("Recruiter123!"),
      role: UserRole.RECRUITER,
      organizationId: organization.id,
    },
  });

  await prisma.user.upsert({
    where: { email: "sam@talentsync.com" },
    update: {
      role: UserRole.VIEWER,
      organizationId: organization.id,
      passwordHash: hashPassword("Viewer123!"),
    },
    create: {
      email: "sam@talentsync.com",
      name: "Sam Rivera",
      passwordHash: hashPassword("Viewer123!"),
      role: UserRole.VIEWER,
      organizationId: organization.id,
    },
  });

  await Promise.all([
    prisma.candidate.upsert({
      where: { externalId: "cand-olivia-chen" },
      update: {},
      create: {
        externalId: "cand-olivia-chen",
        firstName: "Olivia",
        lastName: "Chen",
        email: "olivia.chen@example.com",
        phone: "(415) 555-0196",
        status: "new",
        organizationId: organization.id,
      },
    }),
    prisma.candidate.upsert({
      where: { externalId: "cand-marcus-hart" },
      update: {},
      create: {
        externalId: "cand-marcus-hart",
        firstName: "Marcus",
        lastName: "Hart",
        email: "marcus.hart@example.com",
        phone: "(212) 555-0142",
        status: "in review",
        organizationId: organization.id,
      },
    }),
    prisma.candidate.upsert({
      where: { externalId: "cand-priya-sharma" },
      update: {},
      create: {
        externalId: "cand-priya-sharma",
        firstName: "Priya",
        lastName: "Sharma",
        email: "priya.sharma@example.com",
        phone: "(310) 555-0120",
        status: "interview",
        organizationId: organization.id,
      },
    }),
  ]);

  console.log("✅ Seed data created successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
