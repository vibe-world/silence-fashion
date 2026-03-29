import { Product, Collection } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Structural Silk Gown',
    slug: 'structural-silk-gown',
    price: 2400,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpLC8pYaWOaMJLMPls8XPyMUBCih8UxQ3-Dt7s8hUHGhV1-Zmx-v4eMFqJQ2OOAb7FubWY6P7AJjAjEC3Hondm8Q_XDnCpHJn8391XoEEkfoBOaGCJ3yCxu8eNnLi4GUIICl5gmb3FleYzkeloRn9TV7o02gaYGlaYI9JAmvZwzALg8Q_z2WD-aErmasEHo9X2ywEPG1t-pA6pE8fSNRlcUT6mrAHI3If9Glcaroa9Qy92mFOcVLFtHxFPJJZOgbBUBRxo5v2_tuc',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuYDagwojgFHbvtmPAW3CY_FB77QFCSopfv_89AajIF4uH1XQzbXE6k8WuKpYxyoDd0clO7Mdt4jpA-sGgVXR2AwS7IF2x1Q93SNPqwOPmDPEQUicJTIeIHYW2c9QnpOeLyprfBu4dGOGafVsuEQeIyf63Ni6Edl3XHN_z0HRZouZOsQzuVjIFEzkg6vEVB3KJPiYBGM_SKYGcvG-QjiCiK-SwEA0TYh0U7DLkJ-vonB7-oL7zNatkwBZ0PinfqIrE8-jXiynaRiA',
    },
    description: 'Avant-garde vibrant yellow architectural dress with intricate structural details.',
    category: 'Dresses',
    collection: 'the-silent-edit',
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
    label: 'Limited Edition',
  },
  {
    id: '2',
    name: 'Charcoal Monolith Overcoat',
    slug: 'charcoal-monolith-overcoat',
    price: 3850,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBSiMTyEXml8h9ruEMyBJ5OYcbKTmZWLpo5hpH7pfv5Z8CYk1ZhyXvqGY8D2X2t3a-ynXGcQwEJmv379fG_tJATAPFPgAwITHZnLjcpy1xzT5sR7wueSleNBYU2zva9L6XOKMlLGmpmSoFU7pXMeRP9Qd07QNiWPzxWJn2cF4UUnixdsd5cFSTGDTDcMlEyqQq6eomxFpJlUYfp9DvMV9rpP8TmvzVgcl4qpkliOyo-tIDsJG_1o83HXIrzHF60NYBrHWl7MYYPS8',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtiZ5yHm1YWZp2vPvid4OBKzUmQZkBow7BvKzDu7rrWjzUCzd_JmyTI7nDAOC3OxweK9SXfRdVOPgvLzhxXakH5h1WR0Gi4GK9CoDcvSWxN-bZzBPUckVIPirpxjFPnYUY0YamPKoLHvtQeGYxzkv0NYZlziXLGY4F1KgBHu6ENoyL5yrBgI-RTzOO2Agx9lCODMG-WDpNZD9v1_mGEBK-_o7SKYKAkn5ITN2cLCvsQgiT_ayKZC0k4OplphqZK_ZZiEvKGGsc78s',
    },
    description: 'Oversized minimalist grey wool coat with precision tailoring.',
    category: 'Outerwear',
    collection: 'the-silent-edit',
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    label: 'Hand-finished',
  },
  {
    id: '3',
    name: 'Ethereal Organza Layer',
    slug: 'ethereal-organza-layer',
    price: 1150,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK1qiIPQlL9ZHGHQK4KpS6xKuzhYeozSxiK-kwXDtwv4vP-Tjh5mJMBBHhhvaKEjBc4tnsse2bud5w7DQ-n4J3ZC1j-b305U0GZLFz-W8p9RnGs4316H47AMplz5l7tcKcdg02_xx_s_raaUZjQB2gTjxe-2Zhyu6yB0SvK8PQVCkWOCytuCT2tCPnh2webyxxAQ15rLyRdNeCX_UGkrHY-C-1d-iq6UVQwaBYWbFZfR8x4qJnZO-bESVsUP1E9SiWbmDDWEv_Mmw',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaEJc3mufjsBf-Ktt3HGRn-wVGa8rdWdHJKBwkhfFhf84G2CRUUATSuzRVCXZVuk0_KGBp1_OZAgWynqRWHQ6njM0op_5xl0WhG3W6x5U2lj1oi2Vu3TDwUQHQsOrphMOOUTRZc4sB1j8Vz5AiR7N5eyGBRIcRfdNy_SNOwbo66pDeaVldAcJTlk-2RekL3GIji5SvXvZxChp0pJVEvj9yCIfBnst-ko6RR2batDaUgANhjX94DJrN0xLq9O9GoJ76sWuCk9oeTkc',
    },
    description: 'Sheer floral silk blouse with ethereal movement and delicate details.',
    category: 'Tops',
    collection: 'the-silent-edit',
    sizes: ['XS', 'S', 'M'],
    inStock: true,
    label: 'Archival Piece',
  },
  {
    id: '4',
    name: 'The Archive No. 04',
    slug: 'the-archive-no-04',
    price: 5200,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_fuVRCZfvFJf28hn2m_Av4V8BXRPV9F9u6m6S4NiKaYggzX4drQZEn_1jiP6x3rZRNosiUpvUNritWtfBNK5Y91jWg7UKr8nngWbMTnpDQuCzaClr5iTdj0L7SChodYrbzvPe1THH4T84KraYHUILlVMLcdh_H1C6ut1sG10FclAMvx-2eL1IBhTN6AzcqKdS3-pGMTXzl8xInG6E4og35l3ROpz4vCYiSvd6r_p-fqioDPoVp0zfLkRuC-I-9rFDRksynptZrKU',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_fuVRCZfvFJf28hn2m_Av4V8BXRPV9F9u6m6S4NiKaYggzX4drQZEn_1jiP6x3rZRNosiUpvUNritWtfBNK5Y91jWg7UKr8nngWbMTnpDQuCzaClr5iTdj0L7SChodYrbzvPe1THH4T84KraYHUILlVMLcdh_H1C6ut1sG10FclAMvx-2eL1IBhTN6AzcqKdS3-pGMTXzl8xInG6E4og35l3ROpz4vCYiSvd6r_p-fqioDPoVp0zfLkRuC-I-9rFDRksynptZrKU',
    },
    description: 'Volume-based sculpture piece in obsidian silk with extreme architectural form.',
    category: 'Dresses',
    collection: 'archive',
    sizes: ['S', 'M'],
    inStock: true,
    label: 'Archive Piece',
  },
  {
    id: '5',
    name: 'Bruised Leather Chelsea',
    slug: 'bruised-leather-chelsea',
    price: 950,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBigUcLcdb6dfZc2DaprCgOVMjC4bwLOyplyyc7YkqfCyw2U5BnzkIKumRoeIiAuw30nYgciW8SvK9UCcVNtVHHluI8fjDAJ71HRxHE63W7XCbcCPYGapOHFZsFl_qVgfBMU-J3JJ8EFOgSYwoegOljJsKyvac6efPpY2E86sSRLbfwm8-S-UITlbGwaoj1A4GriXdo1-pIqfwjOevwws-JFvtknASID3_vwlMWL8qGCaaJiKRp0tBRCVXKNTE7QGLrQjXwe6ynt6c',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBigUcLcdb6dfZc2DaprCgOVMjC4bwLOyplyyc7YkqfCyw2U5BnzkIKumRoeIiAuw30nYgciW8SvK9UCcVNtVHHluI8fjDAJ71HRxHE63W7XCbcCPYGapOHFZsFl_qVgfBMU-J3JJ8EFOgSYwoegOljJsKyvac6efPpY2E86sSRLbfwm8-S-UITlbGwaoj1A4GriXdo1-pIqfwjOevwws-JFvtknASID3_vwlMWL8qGCaaJiKRp0tBRCVXKNTE7QGLrQjXwe6ynt6c',
    },
    description: 'Minimalist black luxury leather Chelsea boots with refined details.',
    category: 'Footwear',
    sizes: ['6', '7', '8', '9', '10', '11'],
    inStock: true,
  },
  {
    id: '6',
    name: 'The Leisure Series — 01',
    slug: 'the-leisure-series-01',
    price: 1800,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0sq1DaScrUE7_w6BVdzk4IQBgJc-B8C1t0W-Z1Org-Oan2FMUZJk1Sr8GkzjQl6-cMBchjIbYcbgZukLxIcI7iUK7gGRUmKbp-RoUKTTR0PzEbpvT4eicbHAMlfqK0fwiCWZxkvwUqJeP9cGPwmLVi_M2-Z-ASacDxbeE-228JMwzrbpdB_2hyhRSWam-VVfoDfqKyBrbgkW5INYbK-mW8BMRG_4igP09Mt2j3q3Mg7MSr2fAK-uHZJwrdal2Mr10TTEj36mUqKk',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0sq1DaScrUE7_w6BVdzk4IQBgJc-B8C1t0W-Z1Org-Oan2FMUZJk1Sr8GkzjQl6-cMBchjIbYcbgZukLxIcI7iUK7gGRUmKbp-RoUKTTR0PzEbpvT4eicbHAMlfqK0fwiCWZxkvwUqJeP9cGPwmLVi_M2-Z-ASacDxbeE-228JMwzrbpdB_2hyhRSWam-VVfoDfqKyBrbgkW5INYbK-mW8BMRG_4igP09Mt2j3q3Mg7MSr2fAK-uHZJwrdal2Mr10TTEj36mUqKk',
    },
    description: 'Minimalist lounge wear set in beige linen, perfect for relaxed elegance.',
    category: 'Loungewear',
    collection: 'leisure',
    sizes: ['S', 'M', 'L'],
    inStock: true,
  },
  {
    id: '7',
    name: 'Cased Leather Trench',
    slug: 'cased-leather-trench',
    price: 4400,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXSPB5GIwKhmuOXnWyQayhcQ0zSv2lcRinwe-3aRMSMdk44DzEqJ2SSoIH3az6NClfumnaHi7mjtDKZEsW27XCuTATFEocB0EM1FtdpQ1OqLSQ9Os5XXMj6pE2g5T6gMvV2vXr_gzKORQh7jXQj7aqhaz5Y2v7jbLdGo_djqh3Fc4HkN2mVoSLW_3bLwNfaOOl3BGfscqjbK3Q1T4rEUIvDVqlvFFI9GQsVS3KN_P8xG9n-U92r1_5NXiCHfk2kTtVK7lURJcMbMM',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXSPB5GIwKhmuOXnWyQayhcQ0zSv2lcRinwe-3aRMSMdk44DzEqJ2SSoIH3az6NClfumnaHi7mjtDKZEsW27XCuTATFEocB0EM1FtdpQ1OqLSQ9Os5XXMj6pE2g5T6gMvV2vXr_gzKORQh7jXQj7aqhaz5Y2v7jbLdGo_djqh3Fc4HkN2mVoSLW_3bLwNfaOOl3BGfscqjbK3Q1T4rEUIvDVqlvFFI9GQsVS3KN_P8xG9n-U92r1_5NXiCHfk2kTtVK7lURJcMbMM',
    },
    description: 'Structured leather trench coat with high collar, minimalist fashion style.',
    category: 'Outerwear',
    sizes: ['S', 'M', 'L'],
    inStock: true,
  },
  {
    id: '8',
    name: 'Noir Tailored Blazer',
    slug: 'noir-tailored-blazer',
    price: 2900,
    images: {
      main: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKATqRvFffEp4fk_H2VRqqKcMq7V_r8DhnRRqBvDCRBSVUMbdxzVT5n1p9x30UZOe5WJlOa48PZYxtw_O-iUm6PwrbTnrLGwQZT2i-ScvXylKi-6COKDV7BRmDIdXMPbWR8hZHBKT-5_SZj1XeNNAJjC-68TZ9-yWp-TTjaEW3aiTXZjZkB7gVWNb33ROp-7en8YILBN7g_IpRQKwpvMYX92L45isavriJb90NQXPf7r_B1P6vhpCG2dgeGPTF6TnQPXm55NDgTw',
      hover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKATqRvFffEp4fk_H2VRqqKcMq7V_r8DhnRRqBvDCRBSVUMbdxzVT5n1p9x30UZOe5WJlOa48PZYxtw_O-iUm6PwrbTnrLGwQZT2i-ScvXylKi-6COKDV7BRmDIdXMPbWR8hZHBKT-5_SZj1XeNNAJjC-68TZ9-yWp-TTjaEW3aiTXZjZkB7gVWNb33ROp-7en8YILBN7g_IpRQKwpvMYX92L45isavriJb90NQXPf7r_B1P6vhpCG2dgeGPTF6TnQPXm55NDgTw',
    },
    description: 'High-contrast editorial fashion piece in structured black avant-garde design.',
    category: 'Outerwear',
    collection: 'autumn-winter-2024',
    sizes: ['XS', 'S', 'M', 'L'],
    inStock: true,
  },
];

export const collections: Collection[] = [
  {
    name: 'The Silent Edit',
    slug: 'the-silent-edit',
    description: 'Curated pieces that speak in whispers. Our signature collection embodying quiet luxury.',
    season: 'Autumn / Winter 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpLC8pYaWOaMJLMPls8XPyMUBCih8UxQ3-Dt7s8hUHGhV1-Zmx-v4eMFqJQ2OOAb7FubWY6P7AJjAjEC3Hondm8Q_XDnCpHJn8391XoEEkfoBOaGCJ3yCxu8eNnLi4GUIICl5gmb3FleYzkeloRn9TV7o02gaYGlaYI9JAmvZwzALg8Q_z2WD-aErmasEHo9X2ywEPG1t-pA6pE8fSNRlcUT6mrAHI3If9Glcaroa9Qy92mFOcVLFtHxFPJJZOgbBUBRxo5v2_tuc',
    productIds: ['1', '2', '3'],
  },
  {
    name: 'Archive',
    slug: 'archive',
    description: 'Timeless pieces from our archival collection. Where art meets fashion.',
    season: 'Timeless',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_fuVRCZfvFJf28hn2m_Av4V8BXRPV9F9u6m6S4NiKaYggzX4drQZEn_1jiP6x3rZRNosiUpvUNritWtfBNK5Y91jWg7UKr8nngWbMTnpDQuCzaClr5iTdj0L7SChodYrbzvPe1THH4T84KraYHUILlVMLcdh_H1C6ut1sG10FclAMvx-2eL1IBhTN6AzcqKdS3-pGMTXzl8xInG6E4og35l3ROpz4vCYiSvd6r_p-fqioDPoVp0zfLkRuC-I-9rFDRksynptZrKU',
    productIds: ['4'],
  },
  {
    name: 'Leisure',
    slug: 'leisure',
    description: 'Relaxed elegance for modern living. Comfort without compromise.',
    season: 'Year Round',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0sq1DaScrUE7_w6BVdzk4IQBgJc-B8C1t0W-Z1Org-Oan2FMUZJk1Sr8GkzjQl6-cMBchjIbYcbgZukLxIcI7iUK7gGRUmKbp-RoUKTTR0PzEbpvT4eicbHAMlfqK0fwiCWZxkvwUqJeP9cGPwmLVi_M2-Z-ASacDxbeE-228JMwzrbpdB_2hyhRSWam-VVfoDfqKyBrbgkW5INYbK-mW8BMRG_4igP09Mt2j3q3Mg7MSr2fAK-uHZJwrdal2Mr10TTEj36mUqKk',
    productIds: ['6'],
  },
  {
    name: 'Autumn / Winter 2024',
    slug: 'autumn-winter-2024',
    description: 'The New Avant Garde. Our latest seasonal collection pushing boundaries.',
    season: 'Autumn / Winter 2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKATqRvFffEp4fk_H2VRqqKcMq7V_r8DhnRRqBvDCRBSVUMbdxzVT5n1p9x30UZOe5WJlOa48PZYxtw_O-iUm6PwrbTnrLGwQZT2i-ScvXylKi-6COKDV7BRmDIdXMPbWR8hZHBKT-5_SZj1XeNNAJjC-68TZ9-yWp-TTjaEW3aiTXZjZkB7gVWNb33ROp-7en8YILBN7g_IpRQKwpvMYX92L45isavriJb90NQXPf7r_B1P6vhpCG2dgeGPTF6TnQPXm55NDgTw',
    productIds: ['8', '1', '2'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  const collection = getCollectionBySlug(collectionSlug);
  if (!collection) return [];
  return products.filter((p) => collection.productIds.includes(p.id));
}
