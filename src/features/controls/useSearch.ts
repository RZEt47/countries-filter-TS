import { useSelector } from "react-redux";
import { setSearch } from "./controlsSlice";
import { selectSearch } from "./controlsSelectors";
import { useAppDispatch } from "store";
import { ChangeEventHandler } from "react";

type onSearch = ChangeEventHandler<HTMLInputElement>;

export const useSearch = (): [string, onSearch] => {
    const dispatch = useAppDispatch();
    const search = useSelector(selectSearch);

    const handleSearch: onSearch = (e) => {
        dispatch(setSearch(e.target.value));
    };

    return [search, handleSearch];
};
