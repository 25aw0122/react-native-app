declare module "react-native-screenshot-detect" {
  import { Component } from "react";
  interface Props {
    onScreenshot: () => void;
  }
  export default class ScreenshotDetect extends Component<Props> {}
}