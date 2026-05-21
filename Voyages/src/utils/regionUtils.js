export const REGIONS = ["Asie", "Europe", "Afrique", "Amérique", "Océanie"]

export const regionToSlug = (region) =>
    region
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/\s+/g, "-")

const SLUG_TO_REGION = {
    asie: "Asie",
    europe: "Europe",
    afrique: "Afrique",
    amerique: "Amérique",
    oceanie: "Océanie",
}

export const slugToRegion = (slug) => SLUG_TO_REGION[slug] ?? null
