// Mocking AI interactions since we require an API key
export interface NutritionAnalysis {
  foodName: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  micros: {
    calcium: string;
    iron: string;
    sodium: string;
    vitaminC: string;
  };
}

export const analyzeFoodImage = async (imageUri: string): Promise<NutritionAnalysis[]> => {
  console.log(`Analyzing image at ${imageUri} with OpenAI Vision...`);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Return realistic mock data
  return [
    {
      foodName: "Grilled Chicken Salad",
      calories: 350,
      macros: {
        protein: 45,
        carbs: 12,
        fats: 15
      },
      micros: {
        calcium: "15%",
        iron: "10%",
        sodium: "400mg",
        vitaminC: "25%"
      }
    }
  ];
};
