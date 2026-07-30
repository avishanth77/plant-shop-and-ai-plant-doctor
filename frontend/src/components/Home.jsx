import React from 'react';
// import Hero from "./components/Hero";
// import QuizSection from "./components/QuizSection";
// import ProductGrid from "./components/ProductGrid";
import Hero from './Hero';
import QuizSection from './QuizSection';
import ProductGrid from './ProductGrid';

export default function HomeView() {
  // Mock data tailored for the homepage featured grid preview block
  const mockHomePlants = [
    {
      id: 1,
      name: "Monstera Deliciosa",
      price: "65.00",
      size: "Large",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpFpLdojZSG1aICeVMG1UjAlT9GbWU1iyyVAElRTklT2w5uRemdrpFEuabv7hSZ60rXIR6Ttp-hvhQpcl1w0EJ8DKMd9y4URSrmwHXTtduUgG6rl8bjOsp53Bgll28Gx8gaQtBOvmIZ9cSy_5M7FT4BxmN1UuFNX_AE4oFYQAJAVo-Yu94LJGymuL00XqcSv_BIj3hJr_Ig2ob6HfhqqQ6s1HOmeNRt_4B1q1uEu6ajU0vRlrTN_lH98b1mv3Y-MoNCvijpe1RWIJd",
      tags: ["Beginner Friendly"]
    },
    {
      id: 2,
      name: "Fiddle Leaf Fig",
      price: "85.00",
      size: "Extra Large",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtBAyV8nuWrPi9jDOnmLgn0OVsh6NwdmIadSJI5q8kcIZDkO7ih4QhVogSeRFVPHwvRJ55hFYiuMI9709sKHixkH7JnA1Dvhh9joyHc83nzDGYHLKKZfztaVlyvN9H2Rzj_7K9sEubjkfi5Z4LYGd_pCl_FaOmItZomPuXt6u3X2JSiWCQABfwiS2Z9gKruJKpY96_pJnAhZMEhqwJf_2wYgArCMkqpd_ctPuvRrS7SjUHIaKPUcBTTt6UUNokKSqNbzOHyKMGWHDg",
      tags: ["Bright Light"]
    },
    {
      id: 3,
      name: "Golden Pothos",
      price: "35.00",
      size: "Medium",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7vGYTJZbGjU16oob_-FZAKY25-_rFhk5FVgMt_tvpGOsQHbNLHhQBXIdBsdMU12jGD9VBflO6Q9Wijd4LY8D-Jur-N39hvMkhmD_ejHh784GXJ3FR7F0uX-iWq5lBbHf4wx3PnnRSRMLQWZEYc2MTm2aJUYS9_0sgKj9NCAh_sdLitkfJzBBo0vjnuwGnmwSJ1lJv8UtuJ8r_KPEB6Ak-QHy-vYLF1eebppgWiHKVKvG2Z2ShEcsSi7YJ9yZXg07uOUiAN1m70bCy",
      tags: ["Low Light", "Air Purifying"]
    }
  ];

  return (
    <>
      <Hero />
      <QuizSection />
      <ProductGrid plants={mockHomePlants} />
    </>
  );
}