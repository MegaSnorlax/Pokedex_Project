
import {Cache} from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cache: Cache) {
    this.cache = cache;
  }

  private async fetchWithCache<T>(url: string): Promise<T> {
    const cached = this.cache.get<T>(url);
    if (cached !== undefined) {
      return cached.val;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    const data: T = await response.json();


    this.cache.add(url, data);
    return data;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations | undefined>  {

    let shallowLocationURL: string;
    if( pageURL === undefined){
        shallowLocationURL = `${PokeAPI.baseURL}/location-area`
    } else {
        shallowLocationURL = pageURL;
    }

    try {
        return await this.fetchWithCache(shallowLocationURL);

        // if (!response.ok) {
        // throw new Error(`${response.status} ${response.statusText}`);
        // }

        // const data: ShallowLocations = await response.json();
        // return data;

    } catch (err) {
      throw new Error(`Error fetching locations: ${(err as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location | undefined> {

    const url: string = `${PokeAPI.baseURL}/location-area/${locationName}`
    try {
      return await this.fetchWithCache(url);

      // if (!response.ok) {
      //   throw new Error(`${response.status} ${response.statusText}`);
      // }

      // const data: Location = await response.json();
      // return data;

    } catch (err) {
      throw new Error(
        `Error fetching location '${locationName}': ${(err as Error).message}`,
      );
    }
  }  

  async fetchExplore(locationName: string): Promise<Location | undefined> {

    const url: string = `${PokeAPI.baseURL}/location-area/${locationName}`
    try {
      return await this.fetchWithCache(url);

    } catch (err) {
      throw new Error(
        `Error fetching location '${locationName}': ${(err as Error).message}`,
      );
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon | undefined> {

    const url: string = `${PokeAPI.baseURL}/pokemon/${pokemonName}`
    try {
      return await this.fetchWithCache(url);

    } catch (err) {
      throw new Error(
        `Error fetching location '${pokemonName}': ${(err as Error).message}`,
      );
    }
  }


}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};

type NamedAPIResource = {
  name: string;
  url: string;
};

type Ability = {
  is_hidden: boolean;
  slot: number;
  ability: NamedAPIResource | null;
};

type Form = NamedAPIResource;

type GameIndex = {
  game_index: number;
  version: NamedAPIResource;
};

type HeldItemVersionDetail = {
  rarity: number;
  version: NamedAPIResource;
};

type HeldItem = {
  item: NamedAPIResource;
  version_details: HeldItemVersionDetail[];
};

type MoveVersionGroupDetail = {
  level_learned_at: number;
  version_group: NamedAPIResource;
  move_learn_method: NamedAPIResource;
  order: number | null;
};

type Move = {
  move: NamedAPIResource;
  version_group_details: MoveVersionGroupDetail[];
};

type BasicSprites = {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type DreamWorldSprites = {
  front_default: string | null;
  front_female: string | null;
};

type HomeSprites = {
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type OfficialArtworkSprites = {
  front_default: string | null;
  front_shiny: string | null;
};

type ShowdownSprites = {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type GenerationIRedBlueYellowSprites = {
  back_default: string | null;
  back_gray: string | null;
  front_default: string | null;
  front_gray: string | null;
};

type GenerationIICrystalSprites = {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
};

type GenerationIIGoldSilverSprites = {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
};

type GenerationIIIEmeraldSprites = {
  front_default: string | null;
  front_shiny: string | null;
};

type GenerationIIIRubySapphireSprites = {
  back_default: string | null;
  back_shiny: string | null;
  front_default: string | null;
  front_shiny: string | null;
};

type GenerationIVSprites = {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type GenerationVAnimatedSprites = {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type GenerationVSprites = {
  animated: GenerationVAnimatedSprites;
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type GenerationVISprites = {
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type GenerationVIIIconsSprites = {
  front_default: string | null;
  front_female: string | null;
};

type GenerationVIIUltraSunUltraMoonSprites = {
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type Sprites = BasicSprites & {
  other: {
    dream_world: DreamWorldSprites;
    home: HomeSprites;
    "official-artwork": OfficialArtworkSprites;
    showdown: ShowdownSprites;
  };
  versions: {
    "generation-i": {
      "red-blue": GenerationIRedBlueYellowSprites;
      yellow: GenerationIRedBlueYellowSprites;
    };
    "generation-ii": {
      crystal: GenerationIICrystalSprites;
      gold: GenerationIIGoldSilverSprites;
      silver: GenerationIIGoldSilverSprites;
    };
    "generation-iii": {
      emerald: GenerationIIIEmeraldSprites;
      "firered-leafgreen": GenerationIIIRubySapphireSprites;
      "ruby-sapphire": GenerationIIIRubySapphireSprites;
    };
    "generation-iv": {
      "diamond-pearl": GenerationIVSprites;
      "heartgold-soulsilver": GenerationIVSprites;
      platinum: GenerationIVSprites;
    };
    "generation-v": {
      "black-white": GenerationVSprites;
    };
    "generation-vi": {
      "omegaruby-alphasapphire": GenerationVISprites;
      "x-y": GenerationVISprites;
    };
    "generation-vii": {
      icons: GenerationVIIIconsSprites;
      "ultra-sun-ultra-moon": GenerationVIIUltraSunUltraMoonSprites;
    };
    "generation-viii": {
      icons: GenerationVIIIconsSprites;
    };
  };
};

type Cries = {
  latest: string;
  legacy: string;
};

type Stat = {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
};

type PokemonType = {
  slot: number;
  type: NamedAPIResource;
};

type PastType = {
  generation: NamedAPIResource;
  types: PokemonType[];
};

type PastAbilityEntry = {
  ability: NamedAPIResource | null;
  is_hidden: boolean;
  slot: number;
};

type PastAbility = {
  generation: NamedAPIResource;
  abilities: PastAbilityEntry[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: Ability[];
  forms: Form[];
  game_indices: GameIndex[];
  held_items: HeldItem[];
  location_area_encounters: string;
  moves: Move[];
  species: NamedAPIResource;
  sprites: Sprites;
  cries: Cries;
  stats: Stat[];
  types: PokemonType[];
  past_types: PastType[];
  past_abilities: PastAbility[];
};