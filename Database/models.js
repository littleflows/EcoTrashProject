import { Model } from '@nozbe/watermelondb';
import { field } from '@nozbe/watermelondb/decorators';

class User extends Model {
  static table = 'users';

  @field('name') name;
  @field('points') points;
  @field('weight_kg') weightKg;
}

class Pickup extends Model {
  static table = 'pickups';

  @field('category') category;
  @field('weight') weight;
  @field('items') items;
  @field('schedule') schedule;
  @field('pickup_date') pickupDate;
  @field('pickup_time') pickupTime;
  @field('address') address;
  @field('estimated_points') estimatedPoints;
  @field('status') status;
}

class WasteCategory extends Model {
  static table = 'waste_categories';

  @field('slug') slug;
  @field('title') title;
  @field('subtitle') subtitle;
  @field('range_poin') rangePoin;
  @field('icon_name') iconName;
  @field('icon_bg') iconBg;
  @field('icon_color') iconColor;
  @field('badge_bg') badgeBg;
  @field('badge_color') badgeColor;
}

class WasteItem extends Model {
  static table = 'waste_items';

  @field('category_slug') categorySlug;
  @field('nama') nama;
  @field('poin') poin;
}

class Reward extends Model {
  static table = 'rewards';

  @field('title') title;
  @field('points_cost') pointsCost;
  @field('points_label') pointsLabel;
  @field('icon_name') iconName;
}

export { User, Pickup, WasteCategory, WasteItem, Reward };