import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const pages = [
  {
    key: "1",
    title: "Luxury and classy hotels",
    subtitle: "Explore beautiful places around the world and find your next stay.",
    image: require("../images/Onboarding1.png"),
  },
  {
    key: "2",
    title: "Find the best place to...",
    subtitle: "Reserve rooms effortlessly with a few quick taps on your screen.",
    image: require("../images/Onboarding2.png"),
  },
  {
    key: "3",
    title: "Be free to explore beautiful adventures, Enjoy Your Stay",
    subtitle: "Relax and experience comfort tailored just for you.",
    image: require("../images/Onboarding3.png"), 
  },
];

export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < pages.length - 1) {
      setIndex(index + 1);
    } else {
      navigation.replace("Login"); 
    }
  };

  return (
    <View style={styles.container}>
     
      <Image
        source={pages[index].image}
        style={styles.image}
        resizeMode="cover"
      />

      
      <View style={styles.textBox}>
        <Text style={styles.title}>{pages[index].title}</Text>
        <Text style={styles.subtitle}>{pages[index].subtitle}</Text>
      </View>

      <View style={styles.bottom}>
      
        <View style={styles.dotsContainer}>
          {pages.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  width: i === index ? 24 : 8,
                  backgroundColor: i === index ? "#000" : "#ccc",
                },
              ]}
            />
          ))}
        </View>

        
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {index === pages.length - 1 ? "Get Started" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff", 
  },
  image: {
    width: width,
    height: "65%",
  },
  textBox: {
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
  },
  subtitle: {
    fontSize: 16,
    color: "#444",
    marginTop: 8,
    lineHeight: 22,
  },
  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    marginTop: "auto",
    marginBottom: 40,
  },
  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
