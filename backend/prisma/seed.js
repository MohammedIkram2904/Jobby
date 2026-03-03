import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Start seeding...\n');

    // 1. Create Skills
    const skillNames = ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'HVAC Technician', 'Pest Control', 'Landscaper'];
    const skills = [];
    for (const name of skillNames) {
        const skill = await prisma.skill.upsert({
            where: { name },
            update: {},
            create: { name },
        });
        skills.push(skill);
        console.log(`  ✅ Skill: ${skill.name}`);
    }

    // 2. Create Sample Users (Professionals)
    const proUsers = [
        { name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91 98765 43210', clerkId: 'sample_pro_1', role: 'PROFESSIONAL' },
        { name: 'Anita Sharma', email: 'anita@example.com', phone: '+91 87654 32109', clerkId: 'sample_pro_2', role: 'PROFESSIONAL' },
        { name: 'Mohammed Ali', email: 'mohammed@example.com', phone: '+91 76543 21098', clerkId: 'sample_pro_3', role: 'PROFESSIONAL' },
        { name: 'Priya Patel', email: 'priya@example.com', phone: '+91 65432 10987', clerkId: 'sample_pro_4', role: 'PROFESSIONAL' },
        { name: 'Suresh Reddy', email: 'suresh@example.com', phone: '+91 54321 09876', clerkId: 'sample_pro_5', role: 'PROFESSIONAL' },
        { name: 'Deepa Nair', email: 'deepa@example.com', phone: '+91 43210 98765', clerkId: 'sample_pro_6', role: 'PROFESSIONAL' },
    ];

    const createdPros = [];
    for (const u of proUsers) {
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: {},
            create: u,
        });
        createdPros.push(user);
        console.log(`  ✅ Pro User: ${user.name}`);
    }

    // 3. Create Professional Profiles
    const profileData = [
        { userId: createdPros[0].id, bio: 'Expert plumber with 12 years of experience. Specializing in residential plumbing, pipe repairs, and bathroom installations. Fast and reliable service guaranteed.', experienceYears: 12, isVerified: true, availabilityStatus: true, averageRating: 4.8 },
        { userId: createdPros[1].id, bio: 'Licensed electrician handling everything from wiring to smart home setups. I prioritize safety and clean work. Available for emergencies.', experienceYears: 8, isVerified: true, availabilityStatus: true, averageRating: 4.9 },
        { userId: createdPros[2].id, bio: 'Master carpenter creating custom furniture, kitchen cabinets, and home renovations. I bring your vision to life with precision craftsmanship.', experienceYears: 15, isVerified: true, availabilityStatus: false, averageRating: 4.7 },
        { userId: createdPros[3].id, bio: 'Professional painter specializing in interior and exterior painting. I use premium paints and meticulous techniques for a flawless finish every time.', experienceYears: 6, isVerified: true, availabilityStatus: true, averageRating: 4.6 },
        { userId: createdPros[4].id, bio: 'HVAC specialist with expertise in AC installation, repair, and maintenance. Keeping your home comfortable all year round.', experienceYears: 10, isVerified: true, availabilityStatus: true, averageRating: 4.5 },
        { userId: createdPros[5].id, bio: 'Eco-friendly cleaning professional. Deep cleaning, move-in/move-out cleaning, and regular maintenance. I leave every space spotless.', experienceYears: 4, isVerified: false, availabilityStatus: true, averageRating: 4.3 },
    ];

    const createdProfiles = [];
    for (const pd of profileData) {
        const profile = await prisma.professionalProfile.upsert({
            where: { userId: pd.userId },
            update: pd,
            create: pd,
        });
        createdProfiles.push(profile);
        console.log(`  ✅ Profile: ${pd.bio.substring(0, 40)}...`);
    }

    // 4. Assign Skills to Professionals
    const skillAssignments = [
        { profileIdx: 0, skillIdx: 0, price: 45 },   // Rajesh - Plumber
        { profileIdx: 0, skillIdx: 7, price: 35 },   // Rajesh - Landscaper (secondary)
        { profileIdx: 1, skillIdx: 1, price: 55 },   // Anita - Electrician
        { profileIdx: 1, skillIdx: 5, price: 60 },   // Anita - HVAC (secondary)
        { profileIdx: 2, skillIdx: 2, price: 50 },   // Mohammed - Carpenter
        { profileIdx: 2, skillIdx: 3, price: 40 },   // Mohammed - Painter (secondary)
        { profileIdx: 3, skillIdx: 3, price: 38 },   // Priya - Painter
        { profileIdx: 4, skillIdx: 5, price: 65 },   // Suresh - HVAC
        { profileIdx: 4, skillIdx: 1, price: 50 },   // Suresh - Electrician (secondary)
        { profileIdx: 5, skillIdx: 4, price: 30 },   // Deepa - Cleaner
        { profileIdx: 5, skillIdx: 6, price: 40 },   // Deepa - Pest Control (secondary)
    ];

    for (const sa of skillAssignments) {
        const profId = createdProfiles[sa.profileIdx].id;
        const skId = skills[sa.skillIdx].id;
        await prisma.professionalSkill.upsert({
            where: { professionalId_skillId: { professionalId: profId, skillId: skId } },
            update: { pricePerHour: sa.price },
            create: { professionalId: profId, skillId: skId, pricePerHour: sa.price },
        });
    }
    console.log(`  ✅ ${skillAssignments.length} skill assignments created`);

    // 5. Create Sample Client Users
    const clientUsers = [
        { name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 99887 76655', clerkId: 'sample_client_1', role: 'CLIENT' },
        { name: 'Sneha Gupta', email: 'sneha@example.com', phone: '+91 88776 65544', clerkId: 'sample_client_2', role: 'CLIENT' },
        { name: 'Arjun Das', email: 'arjun@example.com', phone: '+91 77665 54433', clerkId: 'sample_client_3', role: 'CLIENT' },
    ];

    const createdClients = [];
    for (const cu of clientUsers) {
        const client = await prisma.user.upsert({
            where: { email: cu.email },
            update: {},
            create: cu,
        });
        createdClients.push(client);
        console.log(`  ✅ Client: ${client.name}`);
    }

    // 6. Create Sample Bookings
    const bookingsData = [
        { clientId: createdClients[0].id, professionalId: createdProfiles[0].id, address: '42 MG Road, Bangalore, Karnataka', scheduledAt: new Date('2026-03-05T10:00:00'), price: 180, status: 'COMPLETED' },
        { clientId: createdClients[0].id, professionalId: createdProfiles[1].id, address: '42 MG Road, Bangalore, Karnataka', scheduledAt: new Date('2026-03-08T14:00:00'), price: 220, status: 'ACCEPTED' },
        { clientId: createdClients[1].id, professionalId: createdProfiles[2].id, address: '15 Residency Road, Hyderabad, Telangana', scheduledAt: new Date('2026-03-04T09:00:00'), price: 500, status: 'COMPLETED' },
        { clientId: createdClients[1].id, professionalId: createdProfiles[3].id, address: '15 Residency Road, Hyderabad, Telangana', scheduledAt: new Date('2026-03-10T11:00:00'), price: 300, status: 'REQUESTED' },
        { clientId: createdClients[2].id, professionalId: createdProfiles[4].id, address: '88 Park Street, Kolkata, West Bengal', scheduledAt: new Date('2026-03-06T13:00:00'), price: 260, status: 'COMPLETED' },
        { clientId: createdClients[2].id, professionalId: createdProfiles[0].id, address: '88 Park Street, Kolkata, West Bengal', scheduledAt: new Date('2026-03-12T15:00:00'), price: 150, status: 'REQUESTED' },
        { clientId: createdClients[0].id, professionalId: createdProfiles[5].id, address: '42 MG Road, Bangalore, Karnataka', scheduledAt: new Date('2026-03-03T08:00:00'), price: 120, status: 'ONGOING' },
    ];

    const createdBookings = [];
    for (const bd of bookingsData) {
        const booking = await prisma.booking.create({ data: bd });
        createdBookings.push(booking);
    }
    console.log(`  ✅ ${createdBookings.length} bookings created`);

    // 7. Create Sample Reviews (only for COMPLETED bookings)
    const reviewsData = [
        { bookingId: createdBookings[0].id, clientId: createdClients[0].id, professionalId: createdProfiles[0].id, rating: 5, comment: 'Rajesh fixed my kitchen sink in under an hour. Very professional and clean work. Highly recommend!' },
        { bookingId: createdBookings[2].id, clientId: createdClients[1].id, professionalId: createdProfiles[2].id, rating: 5, comment: 'Mohammed built a beautiful bookshelf for my study. The craftsmanship is amazing. Worth every rupee!' },
        { bookingId: createdBookings[4].id, clientId: createdClients[2].id, professionalId: createdProfiles[4].id, rating: 4, comment: 'Suresh installed my new AC unit quickly. Works perfectly. Slightly over the estimated time but great result.' },
    ];

    for (const rd of reviewsData) {
        await prisma.review.create({ data: rd });
    }
    console.log(`  ✅ ${reviewsData.length} reviews created`);

    console.log('\n🎉 Seeding complete!');
    console.log(`   ${skills.length} skills`);
    console.log(`   ${createdPros.length} professionals`);
    console.log(`   ${createdClients.length} clients`);
    console.log(`   ${createdBookings.length} bookings`);
    console.log(`   ${reviewsData.length} reviews`);
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
