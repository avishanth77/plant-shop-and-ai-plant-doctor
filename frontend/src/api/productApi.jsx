import axios from "./axios";

export const getFeaturedProducts = async () => {
    const response = await axios.get(
        "/products/featured/"
    );

    return response.data;
};