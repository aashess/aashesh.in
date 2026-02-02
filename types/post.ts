

export type Post = {
    title: string;
    slug: string;
    date: string;
    description: string;
}

interface WorkExperience {
    startDate: string;
    endDate: string;
    company: string;
    position: string;
    description: string;   
}

export const experience: WorkExperience[] = [
    {
        startDate: "2022-01-04",
        endDate: "2022-04-03",
        company: "Forage",
        position: "Associate Cloud Engineer",
        description: "Handle several workflow which can be existing piplines into newer framework."
    },
    {
        startDate: "2023-01-04",
        endDate: "2023-04-03",
        company: "Cloudflare",
        position: "Associate Backend Engineer",
        description: "Handled sevearl API endpoint which can be very much legalize into the upcoming work format!!"
    },

]