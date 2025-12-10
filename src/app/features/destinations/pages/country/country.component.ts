import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

interface Attraction {
  name: string;
  description: string;
  img: string;
}

interface Itinerary {
  title: string;
  days: number;
  theme: string;
  stops: string[];
}

@Component({
  standalone: true,
  selector: 'app-country',
  imports: [CommonModule],
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css'],
})
export class CountryComponent {

  countryName = '';
  heroSubtitle = '';
  heroChips: string[] = [];
  heroImage = '';
  mapImage = '';

  attractions: Attraction[] = [];
  itineraries: Itinerary[] = [];
  galleryPhotos: string[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.countryName = this.route.snapshot.paramMap.get('name') || '';

    // Default (for unknown countries)
    this.heroSubtitle = `Discover cities, nature spots, and must-see landmarks in ${this.countryName}`;
    this.heroChips = ['Best for: Explorers', 'Ideal: 3–5 days'];
    this.heroImage = 'assets/images/hero/hero-travel.jpg';
    this.mapImage = 'assets/images/hero/hero-travel.jpg';

    if (this.countryName === 'Canada') {
      this.heroSubtitle = 'From coastal cities to the Rocky Mountains and iconic national parks.';
      this.heroChips = ['Best for: Scenic road trips', 'Ideal: 7–10 days'];
      this.heroImage = 'assets/images/countries/canada.jpg';
      this.mapImage = 'assets/images/attractions/canada/toronto-cn-tower.jpg';

      this.attractions = [
        {
          name: 'Vancouver',
          description: 'Coastal city surrounded by mountains, ocean views, and lively neighbourhoods.',
          img: 'assets/images/attractions/canada/vancouver.jpg',
        },
        {
          name: 'Banff & Lake Louise',
          description: 'Turquoise lakes, glaciers, and the Canadian Rockies in Banff National Park.',
          img: 'assets/images/attractions/canada/lake-louise-banff.jpg',
        },
        {
          name: 'Toronto',
          description: 'CN Tower, vibrant nightlife, shopping, and multicultural city life.',
          img: 'assets/images/attractions/canada/toronto-cn-tower.jpg',
        },
        {
          name: 'Niagara Falls',
          description: 'World-famous waterfalls with boat cruises and walking trails.',
          img: 'assets/images/attractions/canada/niagara-falls-toronto.jpg',
        },
        {
          name: 'Montreal',
          description: 'European-style old town, festivals, food, and French-inspired culture.',
          img: 'assets/images/attractions/canada/montreal.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '3 Days in Vancouver & Whistler',
          days: 3,
          theme: 'City + Nature',
          stops: ['Stanley Park', 'Capilano Suspension Bridge', 'Sea-to-Sky Highway', 'Whistler Village'],
        },
        {
          title: '7 Days Across the Rockies',
          days: 7,
          theme: 'Road Trip',
          stops: ['Calgary', 'Banff', 'Lake Louise', 'Jasper', 'Icefields Parkway'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/canada/vancouver.jpg',
        'assets/images/attractions/canada/lake-louise-banff.jpg',
        'assets/images/attractions/canada/toronto-cn-tower.jpg',
        'assets/images/attractions/canada/niagara-falls-toronto.jpg',
        'assets/images/attractions/canada/montreal.jpg',
      ];
    }

    else if (this.countryName === 'India') {
      this.heroSubtitle = 'Colourful cities, historic monuments, beaches, mountains, and rich culture.';
      this.heroChips = ['Best for: Culture & Food', 'Ideal: 10–14 days'];
      this.heroImage = 'assets/images/countries/india.jpg';
      this.mapImage = 'assets/images/attractions/india/taj-mahal-agra.jpg';

      this.attractions = [
        {
          name: 'Taj Mahal (Agra)',
          description: 'Iconic white marble mausoleum and symbol of love.',
          img: 'assets/images/attractions/india/taj-mahal-agra.jpg',
        },
        {
          name: 'Jaipur',
          description: 'The Pink City with forts, palaces, and traditional bazaars.',
          img: 'assets/images/attractions/india/hawa-mahal-jaipur.jpg',
        },
        {
          name: 'Kerala Backwaters',
          description: 'Peaceful canals, houseboats, and lush green landscapes.',
          img: 'assets/images/attractions/india/kerala-backwaters.jpg',
        },
        {
          name: 'Mumbai',
          description: 'Bollywood city with Marine Drive, nightlife, and famous street food.',
          img: 'assets/images/attractions/india/mumbai.jpg',
        },
        {
          name: 'Manali',
          description: 'Hill station with snow, trekking routes, and mountain adventures.',
          img: 'assets/images/attractions/india/manali.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '5 Days in the Golden Triangle',
          days: 5,
          theme: 'Culture & Heritage',
          stops: ['Delhi', 'Agra (Taj Mahal)', 'Jaipur'],
        },
        {
          title: '7 Days in Kerala',
          days: 7,
          theme: 'Relax & Nature',
          stops: ['Kochi', 'Munnar', 'Alleppey Backwaters', 'Kovalam Beach'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/india/taj-mahal-agra.jpg',
        'assets/images/attractions/india/hawa-mahal-jaipur.jpg',
        'assets/images/attractions/india/kerala-backwaters.jpg',
        'assets/images/attractions/india/mumbai.jpg',
        'assets/images/attractions/india/manali.jpg',
      ];
    }

    else if (this.countryName === 'Italy') {
      this.heroSubtitle = 'Historic cities, coastal views, art, and delicious food everywhere you go.';
      this.heroChips = ['Best for: Art & Food', 'Ideal: 7–10 days'];
      this.heroImage = 'assets/images/countries/italy.jpg';
      this.mapImage = 'assets/images/attractions/italy/colosseum-rome.jpg';

      this.attractions = [
        {
          name: 'Rome',
          description: 'Colosseum, Vatican City, and ancient Roman landmarks.',
          img: 'assets/images/attractions/italy/colosseum-rome.jpg',
        },
        {
          name: 'Venice',
          description: 'Romantic canal city with gondolas and narrow streets.',
          img: 'assets/images/attractions/italy/venice.jpg',
        },
        {
          name: 'Florence (Duomo)',
          description: 'Renaissance art, museums, and beautiful cathedrals like the Duomo.',
          img: 'assets/images/attractions/italy/duomo-florence.jpg',
        },
        {
          name: 'Amalfi Coast',
          description: 'Colourful cliffside towns and scenic coastal drives.',
          img: 'assets/images/attractions/italy/amalfi-coast.jpg',
        },
        {
          name: 'Northern Italy Scenery',
          description: 'Lakes, hills, and charming towns across northern Italy.',
          img: 'assets/images/attractions/italy/italy-scenery.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '5 Days in Rome & Florence',
          days: 5,
          theme: 'History & Art',
          stops: ['Colosseum', 'Trevi Fountain', 'Uffizi Gallery', 'Duomo di Firenze'],
        },
        {
          title: '7 Days in Northern Italy',
          days: 7,
          theme: 'Cities & Lakes',
          stops: ['Milan', 'Lake Como', 'Venice'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/italy/colosseum-rome.jpg',
        'assets/images/attractions/italy/venice.jpg',
        'assets/images/attractions/italy/duomo-florence.jpg',
        'assets/images/attractions/italy/amalfi-coast.jpg',
        'assets/images/attractions/italy/italy-scenery.jpg',
      ];
    }

    else if (this.countryName === 'Russia') {
      this.heroSubtitle = 'Historic cities, museums, winter landscapes, and unique culture.';
      this.heroChips = ['Best for: History & Architecture', 'Ideal: 7–10 days'];
      this.heroImage = 'assets/images/countries/russia.jpg';
      this.mapImage = 'assets/images/attractions/russia/moscow.jpg';

      this.attractions = [
        {
          name: 'Moscow',
          description: 'Red Square, Kremlin, St. Basil’s Cathedral, and busy city life.',
          img: 'assets/images/attractions/russia/moscow.jpg',
        },
        {
          name: 'Saint Petersburg',
          description: 'Historic canals, Hermitage Museum, and elegant palaces.',
          img: 'assets/images/attractions/russia/saint-petersburg.jpg',
        },
        {
          name: 'Lake Baikal',
          description: 'The world’s deepest lake with dramatic winter and summer views.',
          img: 'assets/images/attractions/russia/lake-baikal.jpg',
        },
        {
          name: 'Sochi',
          description: 'Black Sea resort with beaches and access to mountain sports.',
          img: 'assets/images/attractions/russia/sochi.jpg',
        },
        {
          name: 'Kazan',
          description: 'Blend of Russian and Tatar cultures, mosques, and kremlin.',
          img: 'assets/images/attractions/russia/kazan.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '5 Days in Moscow & Saint Petersburg',
          days: 5,
          theme: 'Museums & Landmarks',
          stops: ['Red Square', 'Kremlin', 'Hermitage Museum', 'Nevsky Prospekt'],
        },
        {
          title: '7 Days Explorer Route',
          days: 7,
          theme: 'City + Nature',
          stops: ['Moscow', 'Saint Petersburg', 'Sochi'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/russia/moscow.jpg',
        'assets/images/attractions/russia/saint-petersburg.jpg',
        'assets/images/attractions/russia/lake-baikal.jpg',
        'assets/images/attractions/russia/sochi.jpg',
        'assets/images/attractions/russia/kazan.jpg',
      ];
    }

    else if (this.countryName === 'Switzerland') {
      this.heroSubtitle = 'Snowy peaks, lakes, scenic trains, and cosy mountain towns.';
      this.heroChips = ['Best for: Nature & Trains', 'Ideal: 5–7 days'];
      this.heroImage = 'assets/images/countries/switzerland.jpg';
      this.mapImage = 'assets/images/attractions/switzerland/zermatt.jpg';

      this.attractions = [
        {
          name: 'Zurich',
          description: 'Lakeside city with old town, shops, and cafes.',
          img: 'assets/images/attractions/switzerland/zurich.jpg',
        },
        {
          name: 'Zermatt',
          description: 'Home to the Matterhorn and ski resorts.',
          img: 'assets/images/attractions/switzerland/zermatt.jpg',
        },
        {
          name: 'Lucerne',
          description: 'Charming town with wooden bridges and lake views.',
          img: 'assets/images/attractions/switzerland/lucerne.jpg',
        },
        {
          name: 'Interlaken',
          description: 'Adventure hub for paragliding and mountain excursions.',
          img: 'assets/images/attractions/switzerland/interlaken.jpg',
        },
        {
          name: 'Geneva',
          description: 'Jet d’Eau, chocolate, watches, and international vibes.',
          img: 'assets/images/attractions/switzerland/geneva.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '5 Days in Swiss Alps',
          days: 5,
          theme: 'Alps & Lakes',
          stops: ['Zurich', 'Lucerne', 'Interlaken', 'Zermatt'],
        },
        {
          title: '7 Days Scenic Train Journey',
          days: 7,
          theme: 'Train Experience',
          stops: ['Zurich', 'Lucerne', 'Chur', 'Zermatt (Glacier Express)'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/switzerland/zurich.jpg',
        'assets/images/attractions/switzerland/lucerne.jpg',
        'assets/images/attractions/switzerland/interlaken.jpg',
        'assets/images/attractions/switzerland/zermatt.jpg',
        'assets/images/attractions/switzerland/geneva.jpg',
      ];
    }

    /* 🔽 NEW: CHINA */
    else if (this.countryName === 'China') {
      this.heroSubtitle = 'Ancient history, modern skylines, mountains, and river valleys.';
      this.heroChips = ['Best for: History & City Life', 'Ideal: 7–12 days'];
      this.heroImage = 'assets/images/countries/china.jpg';
      this.mapImage = 'assets/images/attractions/china/shanghai.jpg';

      this.attractions = [
        {
          name: 'Beijing & Forbidden City',
          description: 'Historic palaces, temples, and a gateway to the Great Wall.',
          img: 'assets/images/attractions/china/forbidden-city.jpg',
        },
        {
          name: 'Shanghai Skyline',
          description: 'Modern skyscrapers, the Bund, and bright city nights.',
          img: 'assets/images/attractions/china/shanghai.jpg',
        },
        {
          name: 'Zhangjiajie National Park',
          description: 'Tall sandstone pillars and misty mountain views.',
          img: 'assets/images/attractions/china/zhangjiajie.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '7 Days in Beijing, Xi’an & Shanghai',
          days: 7,
          theme: 'Classic Cities',
          stops: ['Beijing', 'Great Wall area', 'Xi’an', 'Shanghai'],
        },
        {
          title: '10 Days Cities & Nature',
          days: 10,
          theme: 'City + Landscapes',
          stops: ['Beijing', 'Shanghai', 'Zhangjiajie region'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/china/forbidden-city.jpg',
        'assets/images/attractions/china/shanghai.jpg',
        'assets/images/attractions/china/zhangjiajie.jpg',
      ];
    }

    /* 🔽 NEW: DUBAI */
    else if (this.countryName === 'Dubai') {
      this.heroSubtitle = 'Skyscrapers, beaches, malls, and golden desert adventures.';
      this.heroChips = ['Best for: City & Luxury', 'Ideal: 3–5 days'];
      this.heroImage = 'assets/images/countries/dubai.jpg';
      this.mapImage = 'assets/images/attractions/dubai/burj-khalifa.jpg';

      this.attractions = [
        {
          name: 'Burj Khalifa & Downtown',
          description: 'World’s tallest tower, Dubai Mall, and fountain shows.',
          img: 'assets/images/attractions/dubai/burj-khalifa.jpg',
        },
        {
          name: 'Palm Jumeirah',
          description: 'Iconic palm-shaped island with resorts and beach clubs.',
          img: 'assets/images/attractions/dubai/palm-jumeirah.jpg',
        },
        {
          name: 'Dubai Marina',
          description: 'Waterfront skyline, restaurants, and evening walks.',
          img: 'assets/images/attractions/dubai/dubai-marina.jpg',
        },
        {
          name: 'Desert Safari',
          description: 'Dune bashing, sunset photos, and camp BBQ dinners.',
          img: 'assets/images/attractions/dubai/desert-safari.jpg',
        },
        {
          name: 'Dubai Mall & Fountain',
          description: 'Shopping, aquarium, and nightly fountain shows.',
          img: 'assets/images/attractions/dubai/dubai-mall.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '3 Days in Dubai',
          days: 3,
          theme: 'City Highlights',
          stops: ['Burj Khalifa', 'Dubai Mall', 'Dubai Marina', 'Palm Jumeirah'],
        },
        {
          title: '5 Days City & Desert',
          days: 5,
          theme: 'City + Desert',
          stops: ['Burj Khalifa', 'Dubai Marina', 'Desert Safari', 'Old Dubai & Creek area'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/dubai/burj-khalifa.jpg',
        'assets/images/attractions/dubai/palm-jumeirah.jpg',
        'assets/images/attractions/dubai/dubai-marina.jpg',
        'assets/images/attractions/dubai/desert-safari.jpg',
        'assets/images/attractions/dubai/dubai-mall.jpg',
      ];
    }

    /* 🔽 NEW: AUSTRALIA */
    else if (this.countryName === 'Australia') {
      this.heroSubtitle = 'Coastal cities, reefs, deserts, and unique wildlife experiences.';
      this.heroChips = ['Best for: Road Trips & Beaches', 'Ideal: 10–14 days'];
      this.heroImage = 'assets/images/countries/australia.jpg';
      this.mapImage = 'assets/images/attractions/australia/sydney.jpg';

      this.attractions = [
        {
          name: 'Sydney & Harbour',
          description: 'Opera House, Harbour Bridge, and coastal walks like Bondi to Coogee.',
          img: 'assets/images/attractions/australia/sydney.jpg',
        },
        {
          name: 'Wave Rock & Outback Scenery',
          description: 'Striking rock formations and open desert landscapes.',
          img: 'assets/images/attractions/australia/wave-rock.jpg',
        },
      ];

      this.itineraries = [
        {
          title: '10 Days East Coast Highlights',
          days: 10,
          theme: 'Cities & Coast',
          stops: ['Sydney', 'Gold Coast region', 'Cairns / Great Barrier Reef'],
        },
        {
          title: '12 Days City & Outback',
          days: 12,
          theme: 'Mixed Adventure',
          stops: ['Sydney', 'Melbourne ideas', 'Outback & rock formations'],
        },
      ];

      this.galleryPhotos = [
        'assets/images/attractions/australia/sydney.jpg',
        'assets/images/attractions/australia/wave-rock.jpg',
      ];
    }

    else {
      // Unknown country fallback
      this.attractions = [
        {
          name: 'More attractions coming soon',
          description: 'We are still adding details for this destination.',
          img: 'assets/images/hero/hero-travel.jpg',
        },
      ];
      this.itineraries = [];
      this.galleryPhotos = [];
    }
  }
}
