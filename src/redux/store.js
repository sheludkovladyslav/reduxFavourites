import { legacy_createStore as createStore } from "redux";
import { devToolsEnhancer } from "@redux-devtools/extension";
import { rootReducer } from "./reducers";
const enhancer = devToolsEnhancer();

export const Store = createStore(rootReducer, enhancer);
