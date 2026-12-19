import { appSchema, tableSchema } from "@nozbe/watermelondb";

const mySchema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: "users",
      columns: [
        { name: "name", type: "string" },
        { name: "points", type: "string" },
        { name: "weight_kg", type: "string" },
      ],
    }),
    tableSchema({
      name: "pickups",
      columns: [
        { name: "category", type: "string" },
        { name: "weight", type: "string" },
        { name: "items", type: "string" },
        { name: "schedule", type: "string" },
        { name: "pickup_date", type: "string" },
        { name: "pickup_time", type: "string" },
        { name: "address", type: "string" },
        { name: "estimated_points", type: "string" },
        { name: "status", type: "string" },
      ],
    }),
    tableSchema({
      name: "waste_categories",
      columns: [
        { name: "slug", type: "string" },
        { name: "title", type: "string" },
        { name: "subtitle", type: "string" },
        { name: "range_poin", type: "string" },
        { name: "icon_name", type: "string" },
        { name: "icon_bg", type: "string" },
        { name: "icon_color", type: "string" },
        { name: "badge_bg", type: "string" },
        { name: "badge_color", type: "string" },
      ],
    }),
    tableSchema({
      name: "waste_items",
      columns: [
        { name: "category_slug", type: "string", isIndexed: true },
        { name: "nama", type: "string" },
        { name: "poin", type: "string" },
      ],
    }),
    tableSchema({
      name: "rewards",
      columns: [
        { name: "title", type: "string" },
        { name: "points_cost", type: "number" },
        { name: "points_label", type: "string" },
        { name: "icon_name", type: "string" },
      ],
    }),
  ],
});

export default mySchema;
