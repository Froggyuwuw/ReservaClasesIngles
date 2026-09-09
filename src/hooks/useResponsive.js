import { useWindowDimensions } from "react-native";
import { getNativeElementReferenceFromReactNativeDocumentElementInstanceHandle } from "react-native/types_generated/src/private/webapis/dom/nodes/internals/ReactNativeDocumentElementInstanceHandle";

export default function useResponsive(){
const{ width , height} = useWindowDimensions();

const esTable = width >= 768;
const esHorizontal = width > height

return{
    width,
    height,
    esTable,
    esHorizontal,
    columnas : esHorizontal ? 2 : 1 ,   
    anchoTarjeta : esTable ? 320 : Math.min(width * 0.72,300),
    padingHorinzontal: esTable ? 32 : 16
}
}