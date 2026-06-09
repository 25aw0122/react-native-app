import { Modal, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { VideoOff, ChevronDown } from "lucide-react-native";
import  HomeHeader  from "./HomeHeader";//HomeHeaderファイルの内容を読み込んでいる。
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useRef } from "react";



export default function HomeScreen() {
  const [isSearching, setIsSearching] = useState(false);
  const [isTimeModalOpen, setIsTimeModalOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [matchedUser, setMatchedUser] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const users = [
    { name: "HARU", time: "30分" },
    { name: "YUKI", time: "60分" },
    { name: "REN", time: "90分" },
  ];
  return (
    <SafeAreaView style={styles.screen} edges={["top"]}> {/*<View style={styles.screen}></View> だと上にスペースができない*。　edges={["top"]} は「上だけ安全な余白を作る」という意味*/}
      <HomeHeader />{/*HomeHeader */}

      <View style={styles.cameraArea}>
        <Text style={styles.cameraText}>カメラがOFFになっています。</Text>

        <TouchableOpacity style={styles.cameraButton}>
          <VideoOff size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.formArea}>

        <Text style={styles.title}>
          同じ時間を設定した{"\n"}
          相手とマッチングされます。
        </Text>

        <TouchableOpacity
          style={styles.selectBox}
          onPress={() => setIsTimeModalOpen(true)}
        >
          <Text style={styles.placeholder}>
            {selectedTime ?? "勉強時間を選んでください"}
          </Text>
          <ChevronDown size={24} color="#cfcfcf" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => {
            if (!selectedTime) {
              alert("勉強時間を選んでください");
              return;
            }

            setIsSearching(true);
            setMatchedUser(null);

            timerRef.current = setTimeout(() => {  // ← timerRef.current に保存
              const match = users.find((user) => user.time === selectedTime);
              setIsSearching(false);
              if (match) {
                setMatchedUser(match.name);
              } else {
                alert("同じ時間の相手が見つかりませんでした");
              }
            }, 2000);
          }}
        >
          <Text style={styles.searchButtonText}>勉強相手を探す</Text>
        </TouchableOpacity>



        <Modal transparent visible={isSearching} animationType="fade">
          <View style={styles.searchOverlay}>

            <Text style={styles.searchText}>相手を探しています...</Text>

            <TouchableOpacity onPress={() => {
              if (timerRef.current) clearTimeout(timerRef.current);  // ← タイマーを止める
              setIsSearching(false);
            }}>
              <View style={styles.canceltextzone}>
                <Text style={styles.cancelText}>キャンセル</Text>
              </View>
            </TouchableOpacity>
          </View>
        </Modal>
        

        <Modal transparent visible={isTimeModalOpen} animationType="fade">
          <View style={styles.searchOverlay}>
            <View style={styles.timeModal}>
              {["30分", "60分", "90分"].map((time) => (
                <TouchableOpacity
                  key={time}
                  style={styles.timeOption}
                  onPress={() => {
                    setSelectedTime(time);
                    setIsTimeModalOpen(false);
                  }}
                >
                  <Text style={styles.timeOptionText}>{time}</Text>
                </TouchableOpacity>
              ))}


            </View>
          </View>
        </Modal>

        
        <Modal transparent visible={matchedUser !== null} animationType="fade">
          <View style={styles.searchOverlay}>

            <Text style={styles.searchText}>{matchedUser}{"\n"}が見つかりました。勉強を始めますか？</Text>

            <TouchableOpacity onPress={() => { /* 始める処理 */ }}>
              <View style={[styles.canceltextzone, { backgroundColor: "#2384ed", marginBottom: 12 }]}>
                <Text style={[styles.cancelText, { color: "#fff" }]}>始める</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setMatchedUser(null)}>
              <View style={styles.canceltextzone}>
                <Text style={styles.cancelText}>キャンセル</Text>
              </View>
            </TouchableOpacity>

          </View>
        </Modal>
      </View>


    </SafeAreaView>


  );


}



const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  cameraArea: {
    height: 400,
    backgroundColor: "#282828",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  cameraText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  cameraButton: {
    position: "absolute",
    right: 16,
    bottom: 16,
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#f5282d",
    alignItems: "center",
    justifyContent: "center",
  },
  formArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 38,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: 15,
  },
  title: {
    fontSize: 21,
    fontWeight: "800",
    color: "#000",
    lineHeight: 34,
    marginBottom: 20,
  },
  selectBox: {
    height: 52,
    borderWidth: 1,
    borderColor: "#e3e3e3",
    borderRadius: 7,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  placeholder: {
    color: "#cfcfcf",
    fontSize: 14,
    fontWeight: "600",
  },
  searchButton: {
    height: 48,
    borderRadius: 7,
    backgroundColor: "#2384ed",
    alignItems: "center",
    justifyContent: "center",
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  searchOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    alignItems: "center",
    justifyContent: "center",
  },
  searchText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 30,
    textAlign: "center",
  },
  canceltextzone: {
    minWidth: 350,
    maxWidth: 500,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
  },
  cancelText: {
    color: "#000000",
    fontSize: 14,
    fontWeight: "600",
  },
  timeModal: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  timeOption: {
    height: 48,
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  timeOptionText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
  },
});