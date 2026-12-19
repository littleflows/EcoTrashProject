import { Database } from "@nozbe/watermelondb";
import SQLiteAdapter from "@nozbe/watermelondb/adapters/sqlite";
import mySchema from "./schema";
import { User, Pickup, WasteCategory, WasteItem, Reward } from "./models";

const adapter = new SQLiteAdapter({
  schema: mySchema,
});

const database = new Database({
  adapter,
  modelClasses: [User, Pickup, WasteCategory, WasteItem, Reward],
});

// Mengisi data awal jika database masih kosong
export const seedDatabase = async () => {
  // await database.write(() => database.unsafeResetDatabase());
  const userCount = await database.get("users").query().fetchCount();
  if (userCount > 0) {
    return;
  }

  await database.write(async () => {
    await database.get("users").create((user) => {
      user.name = "Niniss";
      user.points = "10000";
      user.weightKg = "18,5";
    });

    await database.get("pickups").create((pickup) => {
      pickup.category = "Anorganik";
      pickup.weight = "4.5";
      pickup.items = "Botol Plastik & Kardus";
      pickup.schedule = "16 Des 2026, 09:00 WIB";
      pickup.pickupDate = "16 Des 2026";
      pickup.pickupTime = "09:00 WIB";
      pickup.address = "Jl. Majapahit No. 24, Sidoarjo";
      pickup.estimatedPoints = "+1.800 Poin";
      pickup.status = "Selesai";
    });

    const categories = [
      {
        slug: "organik",
        title: "Organik",
        subtitle: "Sisa makanan & daun",
        rangePoin: "100 - 200 Poin/kg",
        iconName: "leafOutline",
        iconBg: "#DCFCE7",
        iconColor: "#16A34A",
        badgeBg: "#D1FAE5",
        badgeColor: "#0E9F6E",
      },
      {
        slug: "anorganik",
        title: "Anorganik",
        subtitle: "Plastik, kardus & logam",
        rangePoin: "300 - 800 Poin/kg",
        iconName: "recycle",
        iconBg: "#DBEAFE",
        iconColor: "#2563EB",
        badgeBg: "#D1FAE5",
        badgeColor: "#0E9F6E",
      },
      {
        slug: "ewaste",
        title: "E-Waste",
        subtitle: "Elektronik & baterai",
        rangePoin: "1.500 - 5.000 Poin/kg",
        iconName: "chip",
        iconBg: "#FEF3C7",
        iconColor: "#D97706",
        badgeBg: "#FEF3C7",
        badgeColor: "#B45309",
      },
    ];

    for (const cat of categories) {
      await database.get("waste_categories").create((record) => {
        record.slug = cat.slug;
        record.title = cat.title;
        record.subtitle = cat.subtitle;
        record.rangePoin = cat.rangePoin;
        record.iconName = cat.iconName;
        record.iconBg = cat.iconBg;
        record.iconColor = cat.iconColor;
        record.badgeBg = cat.badgeBg;
        record.badgeColor = cat.badgeColor;
      });
    }

    const items = [
      {
        categorySlug: "organik",
        nama: "Sisa Makanan Rumah Tangga",
        poin: "150 Poin/kg",
      },
      {
        categorySlug: "organik",
        nama: "Daun Kering & Ranting",
        poin: "100 Poin/kg",
      },
      {
        categorySlug: "organik",
        nama: "Ampas Kopi & Teh",
        poin: "200 Poin/kg",
      },
      {
        categorySlug: "anorganik",
        nama: "Botol Plastik (PET)",
        poin: "500 Poin/kg",
      },
      {
        categorySlug: "anorganik",
        nama: "Kardus & Kertas",
        poin: "350 Poin/kg",
      },
      {
        categorySlug: "anorganik",
        nama: "Kaleng Aluminium",
        poin: "800 Poin/kg",
      },
      { categorySlug: "ewaste", nama: "Baterai Bekas", poin: "1.500 Poin/kg" },
      {
        categorySlug: "ewaste",
        nama: "Kabel & Charger Rusak",
        poin: "2.500 Poin/kg",
      },
      {
        categorySlug: "ewaste",
        nama: "Ponsel / PCB Bekas",
        poin: "5.000 Poin/kg",
      },
    ];

    for (const item of items) {
      await database.get("waste_items").create((record) => {
        record.categorySlug = item.categorySlug;
        record.nama = item.nama;
        record.poin = item.poin;
      });
    }
  });
  const rewardCount = await database.get("rewards").query().fetchCount();
  if (rewardCount === 0) {
    await database.write(async () => {
      const rewardList = [
        {
          title: "Pupuk Kompos\n& Bibit",
          pointsCost: 800,
          pointsLabel: "800 Poin",
          iconName: "sprout",
        },
        {
          title: "Voucher Pulsa\nRp 10.000",
          pointsCost: 1000,
          pointsLabel: "1.000 Poin",
          iconName: "phone",
        },
        {
          title: "Saldo E-Wallet\nRp 25.000",
          pointsCost: 2200,
          pointsLabel: "2.200 Poin",
          iconName: "wallet",
        },
      ];

      for (const item of rewardList) {
        await database.get("rewards").create((record) => {
          record.title = item.title;
          record.pointsCost = item.pointsCost;
          record.pointsLabel = item.pointsLabel;
          record.iconName = item.iconName;
        });
      }
    });
  }
};

export default database;
