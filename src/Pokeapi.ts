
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
