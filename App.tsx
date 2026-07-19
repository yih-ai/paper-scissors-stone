import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from "react-native";

type Choice = "stone" | "scissors" | "paper";
type Result = "win" | "lose" | "draw";

type Score = {
  player: number;
  app: number;
  draw: number;
};

const choices: Array<{ id: Choice; label: string; icon: string }> = [
  { id: "stone", label: "石頭", icon: "✊" },
  { id: "scissors", label: "剪刀", icon: "✌️" },
  { id: "paper", label: "布", icon: "✋" }
];

const resultText: Record<Result, string> = {
  win: "你贏了！",
  lose: "App 贏了",
  draw: "平手"
};

function decideRound(player: Choice, app: Choice): Result {
  if (player === app) {
    return "draw";
  }

  if (
    (player === "stone" && app === "scissors") ||
    (player === "scissors" && app === "paper") ||
    (player === "paper" && app === "stone")
  ) {
    return "win";
  }

  return "lose";
}

function randomChoice(): Choice {
  return choices[Math.floor(Math.random() * choices.length)].id;
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [appChoice, setAppChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [score, setScore] = useState<Score>({ player: 0, app: 0, draw: 0 });

  const resultTone = useMemo(() => {
    if (result === "win") {
      return styles.winTone;
    }

    if (result === "lose") {
      return styles.loseTone;
    }

    return styles.drawTone;
  }, [result]);

  function playRound(choice: Choice) {
    const nextAppChoice = randomChoice();
    const nextResult = decideRound(choice, nextAppChoice);

    setPlayerChoice(choice);
    setAppChoice(nextAppChoice);
    setResult(nextResult);
    setScore((current) => ({
      player: current.player + (nextResult === "win" ? 1 : 0),
      app: current.app + (nextResult === "lose" ? 1 : 0),
      draw: current.draw + (nextResult === "draw" ? 1 : 0)
    }));
  }

  function resetGame() {
    setPlayerChoice(null);
    setAppChoice(null);
    setResult(null);
    setScore({ player: 0, app: 0, draw: 0 });
  }

  const playerLabel = choices.find((choice) => choice.id === playerChoice);
  const appLabel = choices.find((choice) => choice.id === appChoice);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.kicker}>Paper Scissors Stone</Text>
          <Text style={styles.title}>來猜拳</Text>
          <Text style={styles.subtitle}>選一個手勢，看看這回合誰比較快。</Text>
        </View>

        <View style={styles.scoreRow}>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreLabel}>你</Text>
            <Text style={styles.scoreValue}>{score.player}</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreLabel}>平手</Text>
            <Text style={styles.scoreValue}>{score.draw}</Text>
          </View>
          <View style={styles.scoreItem}>
            <Text style={styles.scoreLabel}>App</Text>
            <Text style={styles.scoreValue}>{score.app}</Text>
          </View>
        </View>

        <View style={styles.arena}>
          <View style={styles.fighter}>
            <Text style={styles.fighterLabel}>你出</Text>
            <Text style={styles.fighterIcon}>{playerLabel?.icon ?? "?"}</Text>
            <Text style={styles.fighterName}>{playerLabel?.label ?? "還沒出拳"}</Text>
          </View>
          <Text style={styles.versus}>VS</Text>
          <View style={styles.fighter}>
            <Text style={styles.fighterLabel}>App 出</Text>
            <Text style={styles.fighterIcon}>{appLabel?.icon ?? "?"}</Text>
            <Text style={styles.fighterName}>{appLabel?.label ?? "等待中"}</Text>
          </View>
        </View>

        <View style={[styles.resultPanel, resultTone]}>
          <Text style={styles.resultText}>
            {result ? resultText[result] : "準備好了就出拳"}
          </Text>
        </View>

        <View style={styles.choiceGrid}>
          {choices.map((choice) => (
            <Pressable
              key={choice.id}
              accessibilityRole="button"
              accessibilityLabel={`出${choice.label}`}
              onPress={() => playRound(choice.id)}
              style={({ pressed }) => [
                styles.choiceButton,
                pressed && styles.choiceButtonPressed
              ]}
            >
              <Text style={styles.choiceIcon}>{choice.icon}</Text>
              <Text style={styles.choiceLabel}>{choice.label}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="重新開始"
          onPress={resetGame}
          style={({ pressed }) => [
            styles.resetButton,
            pressed && styles.resetButtonPressed
          ]}
        >
          <Text style={styles.resetText}>重新開始</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f2ea"
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 22,
    paddingVertical: 24
  },
  header: {
    gap: 8
  },
  kicker: {
    color: "#5f6f52",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0,
    textTransform: "uppercase"
  },
  title: {
    color: "#1d2a24",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 0
  },
  subtitle: {
    color: "#52605a",
    fontSize: 16,
    lineHeight: 23
  },
  scoreRow: {
    flexDirection: "row",
    gap: 10
  },
  scoreItem: {
    flex: 1,
    alignItems: "center",
    borderColor: "#d9d2c3",
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 12
  },
  scoreLabel: {
    color: "#6b756d",
    fontSize: 13,
    fontWeight: "700"
  },
  scoreValue: {
    color: "#1d2a24",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 2
  },
  arena: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between"
  },
  fighter: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#ded8ca",
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    minHeight: 170,
    justifyContent: "center",
    padding: 16
  },
  fighterLabel: {
    color: "#6b756d",
    fontSize: 13,
    fontWeight: "700"
  },
  fighterIcon: {
    color: "#1d2a24",
    fontSize: 54,
    marginVertical: 10
  },
  fighterName: {
    color: "#1d2a24",
    fontSize: 17,
    fontWeight: "800"
  },
  versus: {
    color: "#9a563c",
    fontSize: 16,
    fontWeight: "900"
  },
  resultPanel: {
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14
  },
  winTone: {
    backgroundColor: "#dcebd7"
  },
  loseTone: {
    backgroundColor: "#f0d8cf"
  },
  drawTone: {
    backgroundColor: "#e8e0d2"
  },
  resultText: {
    color: "#1d2a24",
    fontSize: 20,
    fontWeight: "900"
  },
  choiceGrid: {
    flexDirection: "row",
    gap: 10
  },
  choiceButton: {
    alignItems: "center",
    backgroundColor: "#263d35",
    borderRadius: 8,
    flex: 1,
    minHeight: 104,
    justifyContent: "center",
    padding: 12
  },
  choiceButtonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }]
  },
  choiceIcon: {
    color: "#ffffff",
    fontSize: 32,
    marginBottom: 6
  },
  choiceLabel: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900"
  },
  resetButton: {
    alignItems: "center",
    borderColor: "#263d35",
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 14
  },
  resetButtonPressed: {
    backgroundColor: "#ece4d8"
  },
  resetText: {
    color: "#263d35",
    fontSize: 16,
    fontWeight: "900"
  }
});
