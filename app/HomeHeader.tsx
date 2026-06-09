import React from "react";//3段全部材料の読み込み
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";//viewは箱。Textは文字。Imageは画像。StyleSheet は見た目を書くもの。TouchableOpacity は押せるボタン。
import { Bell, UserRound } from "lucide-react-native";//Bell と UserRound はアイコンです。


export default function HomeHeader() { //exportをつければ他のファイルで使える。
  return (
    <View style={styles.safeArea}> 
      <View style={styles.header}>
        <View style={styles.left}>
          <Image
            source={{ uri: "https://placehold.co/80x80" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>SUZUME</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={25} color="#222" fill="#222" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>1</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <UserRound size={26} color="#222" fill="#222" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.circleIcon}>
            <View style={styles.circleFill} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },
  header: {
    
    height: 64,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ddd",
  },
  name: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111",
    letterSpacing: 0.4,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  iconButton: {
    width: 26,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 2,
    right: -3,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#ef2b2d",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
    lineHeight: 12,
  },
  circleIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#222",
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  circleFill: {
    height: 13,
    backgroundColor: "#222",
  },
});