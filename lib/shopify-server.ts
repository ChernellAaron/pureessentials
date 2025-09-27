const domain = process.env.SHOPIFY_STORE_DOMAIN || "pureessentialssupplies.myshopify.com"
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_API_TOKEN

// Check for placeholder or invalid domains
const isPlaceholderDomain =
  domain === "yourshop.myshopify.com" ||
  domain === "your-shop-name.myshopify.com" ||
  domain.includes("yourshop") ||
  domain.includes("your-shop")

const hasValidShopifyConfig =
  domain && storefrontAccessToken && !isPlaceholderDomain && domain.includes(".myshopify.com")

const endpoint = hasValidShopifyConfig ? `https://${domain}/api/2024-10/graphql.json` : null

export async function shopifyFetch<T>({
  query,
  variables = {},
}: {
  query: string
  variables?: Record<string, any>
}): Promise<T> {
  if (!hasValidShopifyConfig || !endpoint) {
    const configIssues = []
    if (!domain) configIssues.push("SHOPIFY_STORE_DOMAIN is missing")
    if (!storefrontAccessToken) configIssues.push("SHOPIFY_STOREFRONT_API_TOKEN is missing")
    if (isPlaceholderDomain) configIssues.push(`SHOPIFY_STORE_DOMAIN is set to placeholder value: ${domain}`)
    if (domain && !domain.includes(".myshopify.com"))
      configIssues.push("SHOPIFY_STORE_DOMAIN must end with .myshopify.com")

    console.error("[v0] Shopify configuration issues:", configIssues)
    throw new Error(`Shopify configuration invalid: ${configIssues.join(", ")}`)
  }

  console.log("[v0] Making Shopify API request to:", endpoint)

  try {
    const result = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
    })

    console.log("[v0] Shopify API response status:", result.status)

    if (!result.ok) {
      const errorText = await result.text()
      console.error("[v0] Shopify API error response:", errorText)

      // Provide more specific error messages
      if (result.status === 404) {
        throw new Error(`Shopify store not found. Please verify your SHOPIFY_STORE_DOMAIN (${domain}) is correct.`)
      } else if (result.status === 401) {
        throw new Error("Invalid Shopify Storefront API token. Please check your SHOPIFY_STOREFRONT_API_TOKEN.")
      } else {
        throw new Error(`HTTP error! status: ${result.status} - ${errorText}`)
      }
    }

    const data = await result.json()
    console.log("[v0] Shopify API response received successfully")

    if (data.errors) {
      console.error("[v0] GraphQL errors:", data.errors)
      throw new Error(`GraphQL errors: ${JSON.stringify(data.errors)}`)
    }

    return data
  } catch (error) {
    console.error("[v0] Shopify fetch error:", error)
    throw error
  }
}

export const GET_PRODUCTS_QUERY = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
                url
                altText
                width
                height
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                availableForSale
                quantityAvailable
              }
            }
          }
        }
      }
    }
  }
`

export const GET_COLLECTIONS_QUERY = `
  query getCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`

export const GET_COLLECTION_PRODUCTS_QUERY = `
  query getCollectionProducts($handle: String!, $first: Int!) {
    collectionByHandle(handle: $handle) {
      id
      title
      description
      products(first: $first) {
        edges {
          node {
            id
            title
            handle
            description
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 5) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  availableForSale
                  quantityAvailable
                  price {
                    amount
                    currencyCode
                  }
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                }
              }
            }
            tags
            productType
          }
        }
      }
    }
  }
`
