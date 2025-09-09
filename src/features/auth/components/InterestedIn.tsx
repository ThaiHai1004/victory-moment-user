"use client";

import NxButton from "@/components/common/NxButton";
import {  Typography } from "@mui/material";
import Image from "next/image";
import { useState } from "react";
import { InterestsContainer, InterestsContentWrapper, InterestsPanel } from "../components.style";



const interestsList = [
  { name: "Football", icon: "⚽" },
  { name: "Running", icon: "🏃" },
  { name: "Gym", icon: "💪" },
  { name: "Swimming", icon: "🏊" },
  { name: "Golf", icon: "⛳" },
  { name: "Cycling", icon: "🚴" },
  { name: "Tennis", icon: "🎾" },
  { name: "Badminton", icon: "🏸" },
  { name: "Volleyball", icon: "🏐" },
  { name: "Basketball", icon: "🏀" },
  { name: "Table Tennis", icon: "🏓" },
  { name: "Chess", icon: "♟️" },
  { name: "Archery", icon: "🏹" },
  { name: "Billiards", icon: "🎱" },
  { name: "Martial Arts", icon: "🥋" },
  { name: "Mountaineering", icon: "⛰️" },
  { name: "Cooking", icon: "🍳" },
  { name: "Music", icon: "🎵" },
  { name: "Fashion", icon: "👗" },
  { name: "Esports", icon: "🎮" },
  { name: "Travelling", icon: "✈️" },
  { name: "Health", icon: "❤️" },
  { name: "Technology", icon: "💻" },
  { name: "Beauty", icon: "💅" },
  { name: "Art", icon: "🎨" },
  { name: "Architecture", icon: "🏛️" },
  { name: "Film", icon: "🎬" },
  { name: "Pet", icon: "🐾" },
];

export default function InterestedIn() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Football", "Running", "Gym", "Golf", "Music"]);

  const handleInterestClick = (interestName: string) => {
    setSelectedInterests((prev) => {
      if (prev.includes(interestName)) {
        return prev.filter((item) => item !== interestName);
      }
      if (prev.length < 5) {
        return [...prev, interestName];
      }

      return prev;
    });
  };

  return (
    <InterestsPanel>
      <InterestsContentWrapper>
        <Image src="/images/interestes.svg" alt="Login Illustration" width={200} height={200} />
        <Typography variant="h4" component="h1" fontWeight="bold" mt={3}>
          What are you interested in?
        </Typography>
        <Typography variant="body1" color="text.secondary" mt={1}>
          Choose up to five topics you want
        </Typography>
        <InterestsContainer>
          {interestsList.map((interest) => {
            const isSelected = selectedInterests.includes(interest.name);
            return (
              <NxButton
                key={interest.name}
                variant={isSelected ? "primary" : "outlined"}
                startIcon={<span>{interest.icon}</span>}
                onClick={() => handleInterestClick(interest.name)}
                nxColor={isSelected ? "#BB2649" : "black"}
                nxBackgroundColor={isSelected ? "#F8E9ED" : "transparent"}
                nxBorderColor={isSelected ? "#BB2649" : "#E0E2E5"}
              >
                {interest.name}
              </NxButton>
            );
          })}
          <NxButton variant="primary" fullWidth size="large" nxColor="white" nxBackgroundColor="#BB2649">
            Explore now
          </NxButton>
        </InterestsContainer>
      </InterestsContentWrapper>
    </InterestsPanel>
  );
}
