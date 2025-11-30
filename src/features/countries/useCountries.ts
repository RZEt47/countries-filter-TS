import { useSelector } from "react-redux";
import { useEffect } from "react";

import { selectControls } from "features/controls/controlsSelectors";
import { loadCountries } from "./countriesSlice";
import {
    selectCountriesInfo,
    selectVisibleCountries,
} from "./countriesSelectors";
import { RootState, useAppDispatch } from "store";
import { Country } from "types";

export const useCountries = (): [
    Country[],
    ReturnType<typeof selectCountriesInfo>
] => {
    const dispatch = useAppDispatch();
    const controls = useSelector(selectControls);
    const countries = useSelector((state: RootState) =>
        selectVisibleCountries(state, controls)
    );
    const { status, error, qty } = useSelector(selectCountriesInfo);

    useEffect(() => {
        if (!qty) {
            dispatch(loadCountries());
        }
    }, [qty, dispatch]);

    return [countries, { status, error, qty }];
};
