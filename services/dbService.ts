import { db, auth } from './firebaseSetup';
import { collection, addDoc, getDocs, query, Timestamp } from 'firebase/firestore';
import { NutritionAnalysis } from './aiService';

export const saveMeal = async (meal: NutritionAnalysis) => {
  if (!auth.currentUser) return;
  
  try {
    const mealRef = collection(db, 'users', auth.currentUser.uid, 'meals');
    await addDoc(mealRef, {
      ...meal,
      timestamp: Timestamp.now()
    });
    console.log("Meal saved to Firestore");
  } catch (error) {
    console.error("Error saving meal:", error);
  }
};

export const fetchDailyMeals = async () => {
  if (!auth.currentUser) return [];

  const mealRef = collection(db, 'users', auth.currentUser.uid, 'meals');
  const q = query(mealRef);
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => doc.data());
};
