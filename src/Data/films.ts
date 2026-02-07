export type Movie = {
    id: number;
    title: string;
    genre: string;
    note: number;
};



export const films: Movie[] = [
    {
        id: 1,
        title: "The Shawshank Redemption",
        genre: "Drama",
        note: 4.8
    },
    {
        id: 2,
        title: "The Godfather",
        genre: "Crime",
        note: 4.6
    },
    {
        id: 3,
        title: "The Dark Knight",
        genre: "Action",
        note: 4.5
    },
    {
        id: 4,
        title: "The Godfather: Part II",
        genre: "Crime",
        note: 4.8
    },
    {
        id: 5,
        title: "12 Angry Men",
        genre: "Drama",
        note: 4.9
    },
    {
        id: 6,
        title: "Schindler's List",
        genre: "Biography",
        note: 5.0
    },
    {
        id: 7,
        title: "The Lord of the Rings: The Return of the King",
        genre: "Adventure",
        note: 4.8
    }
];