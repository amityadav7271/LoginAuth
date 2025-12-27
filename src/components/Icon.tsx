import React from 'react';
import {StyleSheet, ViewStyle} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Foundation from 'react-native-vector-icons/Foundation';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Zocial from 'react-native-vector-icons/Zocial';

export type IconType =
  | 'AntDesign'
  | 'Entypo'
  | 'EvilIcons'
  | 'Feather'
  | 'FontAwesome'
  | 'FontAwesome5'
  | 'Fontisto'
  | 'Foundation'
  | 'Ionicons'
  | 'MaterialCommunityIcons'
  | 'MaterialIcons'
  | 'Octicons'
  | 'SimpleLineIcons'
  | 'Zocial';

interface IconProps {
  type: IconType;
  name: string;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

const Icon: React.FC<IconProps> = ({
  type,
  name,
  size = 24,
  color = '#000',
  style,
}) => {
  const iconStyle = [styles.icon, style];

  switch (type) {
    case 'AntDesign':
      return <AntDesign name={name} size={size} color={color} style={iconStyle} />;
    case 'Entypo':
      return <Entypo name={name} size={size} color={color} style={iconStyle} />;
    case 'EvilIcons':
      return <EvilIcons name={name} size={size} color={color} style={iconStyle} />;
    case 'Feather':
      return <Feather name={name} size={size} color={color} style={iconStyle} />;
    case 'FontAwesome':
      return <FontAwesome name={name} size={size} color={color} style={iconStyle} />;
    case 'FontAwesome5':
      return <FontAwesome5 name={name} size={size} color={color} style={iconStyle} />;
    case 'Fontisto':
      return <Fontisto name={name} size={size} color={color} style={iconStyle} />;
    case 'Foundation':
      return <Foundation name={name} size={size} color={color} style={iconStyle} />;
    case 'Ionicons':
      return <Ionicons name={name} size={size} color={color} style={iconStyle} />;
    case 'MaterialCommunityIcons':
      return <MaterialCommunityIcons name={name} size={size} color={color} style={iconStyle} />;
    case 'MaterialIcons':
      return <MaterialIcons name={name} size={size} color={color} style={iconStyle} />;
    case 'Octicons':
      return <Octicons name={name} size={size} color={color} style={iconStyle} />;
    case 'SimpleLineIcons':
      return <SimpleLineIcons name={name} size={size} color={color} style={iconStyle} />;
    case 'Zocial':
      return <Zocial name={name} size={size} color={color} style={iconStyle} />;
    default:
      return <MaterialIcons name="error" size={size} color={color} style={iconStyle} />;
  }
};

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});

export default Icon;