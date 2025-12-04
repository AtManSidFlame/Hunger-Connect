declare module "react-native-web-maps" {
  import { Component } from "react";
    import { ViewProps } from "react-native";

  export interface MapViewProps extends ViewProps {
    region?: {
      latitude: number;
      longitude: number;
      latitudeDelta: number;
      longitudeDelta: number;
    };
    style?: any;
  }

  export default class MapView extends Component<MapViewProps> {}

  export interface MarkerProps {
    coordinate: {
      latitude: number;
      longitude: number;
    };
    title?: string;
    description?: string;
  }

  export class Marker extends Component<MarkerProps> {}
}
