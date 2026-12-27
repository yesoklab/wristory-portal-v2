export const OBJKT_CREATOR_ADDRESS = 'tz1eXLHqJXBnp4VFGwFDfMGWcLYVgBUYnA16';
export const OBJKT_GRAPHQL_ENDPOINT = 'https://data.objkt.com/v3/graphql';

export interface ObjktCollection {
  contract: string;
  name: string;
  items: number;
  timestamp: string;
  url: string;
}

export interface ObjktToken {
  fa_contract: string;
  token_id: string;
  name: string;
  description: string;
  supply: number;
  timestamp: string;
  collectionName: string;
  imageUrl: string;
  fallbackImageUrl: string;
  url: string;
  collectionUrl: string;
}

export interface ObjktFeedData {
  collections: ObjktCollection[];
  tokens: ObjktToken[];
  source: 'live' | 'fallback';
  updatedAt: string;
}

// Flagship pinned work (shown in Slot 01 — excluded when selecting the "Latest Objkt Mint" Slot 02)
export const FLAGSHIP_YULGOK_KEY = 'KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq:0';

// Fast Pinata GIF overrides for flagship interactive works
const PINATA_PREVIEW_OVERRIDES: Record<string, string> = {
  'KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq:0':
    'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeic6l6l55fgeqmheoeujdxnnl3e32kmjhzqicgw4pl3xxuikcrujbi',
  'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE:3':
    'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeie6jlupjxfkkl2qn5x72ouz7q6lrhw7bc2ogk4uxmpvff5i4ppcwq',
  'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE:4':
    'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeid4h7nf4vbejr3yv2xy26wnt3dyoetfl24bw2csfoft674uiocqga',
  'KT1T73QpdDyWtMEgVyFAbEH7kJ17HdijD8ff:2':
    '/nobodys-dog/NobodysDog_cover.gif',
  'KT1FYCpBuouzkRScrs265RsNDJS4PehNm7Bz:293':
    'https://amaranth-legal-sole-30.mypinata.cloud/ipfs/bafybeihukfcjgfnzcb6jgn2g3a7zdvpr7xha67es3xdrianl5uqd22qiu4',
};

const ipfsToHttp = (uri?: string | null, gateway = 'https://ipfs.io/ipfs/'): string => {
  if (!uri) return '';
  if (uri.startsWith('ipfs://')) return `${gateway}${uri.slice(7)}`;
  if (uri.startsWith('http://') || uri.startsWith('https://')) return uri;
  return '';
};

export const FALLBACK_OBJKT_COLLECTIONS: ObjktCollection[] = [
  {
    contract: 'KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq',
    name: 'WRISTORY: NAJEON HERITAGE',
    items: 1,
    timestamp: '2026-12-25T02:59:07+00:00',
    url: 'https://objkt.com/collections/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq',
  },
  {
    contract: 'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
    name: 'WRISTORY: CHARACTERS OF HERITAGE',
    items: 4,
    timestamp: '2026-12-25T01:29:16+00:00',
    url: 'https://objkt.com/collections/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
  },
  {
    contract: 'KT1T73QpdDyWtMEgVyFAbEH7kJ17HdijD8ff',
    name: 'Nobody’s Dog',
    items: 1,
    timestamp: '2026-12-16T22:35:19+00:00',
    url: 'https://objkt.com/collections/KT1T73QpdDyWtMEgVyFAbEH7kJ17HdijD8ff',
  },
  {
    contract: 'KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR',
    name: 'WRISTORY: PATRIOTIC LEGACY',
    items: 41,
    timestamp: '2026-04-21T15:24:16+00:00',
    url: 'https://objkt.com/collections/KT1BaZFPGsSfqe1wiz6MUKHKzWdZ3A7emLXR',
  },
];

export const FALLBACK_OBJKT_TOKENS: ObjktToken[] = [
  {
    fa_contract: 'KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq',
    token_id: '0',
    name: 'Yulgok Yi I in Najeon Lacquer',
    description:
      'Neo-Confucian scholar and statesman Yulgok Yi I rendered in interactive najeon chilgi mother-of-pearl lacquer (~14,000 pieces), anchored by Seonghak Jibyo (1575).',
    supply: 1,
    timestamp: '2026-12-27T03:03:04+00:00',
    collectionName: 'WRISTORY: NAJEON HERITAGE',
    imageUrl: PINATA_PREVIEW_OVERRIDES['KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq:0'],
    fallbackImageUrl: 'https://dweb.link/ipfs/bafybeif35ohytecaxn7ziuocyqmq4fieyu55vtu6tk7eplnnegry2xze5u',
    url: 'https://objkt.com/tokens/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq/0',
    collectionUrl: 'https://objkt.com/collections/KT1PoP5xeocC2tL5ZwGzyGD7eUnK7Qf4t1hq',
  },
  {
    fa_contract: 'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
    token_id: '4',
    name: '大韓每日申報 — Ernest Bethell: Let the Paper Live',
    description:
      'Interactive tribute honoring Ernest T. Bethell (1872–1909), founder of the Daehan Maeil Sinbo. Not for sale; all economic rights are dedicated to the Bethell Memorial Society and his family.',
    supply: 1,
    timestamp: '2026-12-27T01:31:22+00:00',
    collectionName: 'WRISTORY: CHARACTERS OF HERITAGE',
    imageUrl: PINATA_PREVIEW_OVERRIDES['KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE:4'],
    fallbackImageUrl: 'https://dweb.link/ipfs/bafkreid4zyyb6gvsw3jbauqctsfdugqbtgvxson5nvwr2dlq3qeu32uqmi',
    url: 'https://objkt.com/tokens/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE/4',
    collectionUrl: 'https://objkt.com/collections/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
  },
  {
    fa_contract: 'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
    token_id: '3',
    name: '安重根 — An Jung-geun: Written in His Own Words',
    description:
      'Calligraphy portrait constructed from An Jung-geun’s own prison writings and sealed with his handprint.',
    supply: 1,
    timestamp: '2026-12-26T01:48:04+00:00',
    collectionName: 'WRISTORY: CHARACTERS OF HERITAGE',
    imageUrl: PINATA_PREVIEW_OVERRIDES['KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE:3'],
    fallbackImageUrl: 'https://dweb.link/ipfs/bafkreib76ooey4minwe64f5ibkpcczjtlhjuxccx4paixgayosc4jqxqlq',
    url: 'https://objkt.com/tokens/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE/3',
    collectionUrl: 'https://objkt.com/collections/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
  },
  {
    fa_contract: 'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
    token_id: '0',
    name: '島山 — Dosan: A Portrait Built of Characters',
    description: 'Typographic portrait of independence leader Dosan Ahn Chang-ho.',
    supply: 1,
    timestamp: '2026-12-25T01:45:55+00:00',
    collectionName: 'WRISTORY: CHARACTERS OF HERITAGE',
    imageUrl: 'https://ipfs.io/ipfs/bafkreignpxi3jz7vs5qv2ohutgihn4lxr2ztciewyty7u2gjgprj3453b4',
    fallbackImageUrl: 'https://dweb.link/ipfs/bafkreignpxi3jz7vs5qv2ohutgihn4lxr2ztciewyty7u2gjgprj3453b4',
    url: 'https://objkt.com/tokens/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE/0',
    collectionUrl: 'https://objkt.com/collections/KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE',
  },
];

const GRAPHQL_QUERY = `
  query FetchWriterPortfolio($creator: String!) {
    fa(
      where: { creator_address: { _eq: $creator }, items: { _gt: 0 } }
      order_by: { timestamp: desc }
      limit: 10
    ) {
      contract
      name
      items
      timestamp
    }
    token(
      where: {
        creators: { creator_address: { _eq: $creator } }
        supply: { _gt: 0 }
      }
      order_by: { timestamp: desc }
      limit: 12
    ) {
      fa_contract
      token_id
      name
      description
      supply
      timestamp
      display_uri
      thumbnail_uri
      fa {
        name
      }
    }
  }
`;

export async function fetchLiveObjktPortfolio(): Promise<ObjktFeedData> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(OBJKT_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: GRAPHQL_QUERY,
        variables: { creator: OBJKT_CREATOR_ADDRESS },
      }),
      signal: controller.signal,
    });

    if (!res.ok) throw new Error(`Objkt API HTTP ${res.status}`);

    const json = await res.json();
    const rawCollections = Array.isArray(json?.data?.fa) ? json.data.fa : [];
    const rawTokens = Array.isArray(json?.data?.token) ? json.data.token : [];

    const collections: ObjktCollection[] = rawCollections
      .filter((c: any) => c?.contract && c?.name)
      .map((c: any) => ({
        contract: String(c.contract),
        name: String(c.name),
        items: Number(c.items) || 0,
        timestamp: String(c.timestamp || ''),
        url: `https://objkt.com/collections/${c.contract}`,
      }));

    // Deduplicate identical titles minted right next to each other (e.g., test draft #2 vs canonical #3)
    const tokens: ObjktToken[] = rawTokens
      .filter((tk: any) => {
        if (!tk?.fa_contract || tk?.token_id === undefined) return false;
        // Skip superseded draft #2 of An Jung-geun Calligraphy in favor of canonical #3
        if (tk.fa_contract === 'KT1EJaThBtQm1MaAMU3TfT6aXQA5AGbCVfqE' && String(tk.token_id) === '2') {
          return false;
        }
        return true;
      })
      .map((tk: any) => {
        const key = `${tk.fa_contract}:${tk.token_id}`;
        const ipfsDisplay = ipfsToHttp(tk.display_uri || tk.thumbnail_uri, 'https://ipfs.io/ipfs/');
        const ipfsFallback = ipfsToHttp(tk.display_uri || tk.thumbnail_uri, 'https://dweb.link/ipfs/');
        const imageUrl = PINATA_PREVIEW_OVERRIDES[key] || ipfsDisplay || ipfsFallback;
        const fallbackImageUrl = ipfsFallback || ipfsDisplay || imageUrl;
        const rawDesc = String(tk.description || '').replace(/\s+/g, ' ').trim();
        return {
          fa_contract: String(tk.fa_contract),
          token_id: String(tk.token_id),
          name: String(tk.name || `Token #${tk.token_id}`),
          description: rawDesc.length > 260 ? `${rawDesc.slice(0, 260)}…` : rawDesc,
          supply: Number(tk.supply) || 1,
          timestamp: String(tk.timestamp || ''),
          collectionName: String(tk.fa?.name || 'Objkt Collection'),
          imageUrl,
          fallbackImageUrl,
          url: `https://objkt.com/tokens/${tk.fa_contract}/${tk.token_id}`,
          collectionUrl: `https://objkt.com/collections/${tk.fa_contract}`,
        };
      })
      .slice(0, 10);

    if (collections.length === 0 && tokens.length === 0) {
      throw new Error('Empty Objkt response');
    }

    return {
      collections: collections.length > 0 ? collections : FALLBACK_OBJKT_COLLECTIONS,
      tokens: tokens.length > 0 ? tokens : FALLBACK_OBJKT_TOKENS,
      source: 'live',
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return {
      collections: FALLBACK_OBJKT_COLLECTIONS,
      tokens: FALLBACK_OBJKT_TOKENS,
      source: 'fallback',
      updatedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timeout);
  }
}
