import {api} from ".";
import {HTTP_METHOD} from "utils/constants/globalConstants.ts";
import {type CustomFieldOption, CustomFieldsType} from "types/custom-fields.type.ts";

const BASE_ACTION_PATH = "/custom-fields";

export const customFieldsApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getAllCustomFieldOptionsByType: builder.query<CustomFieldOption[], { type: CustomFieldsType }>({
            query: ({type}) => ({
                url: `${BASE_ACTION_PATH}/${type}/options`,
                method: HTTP_METHOD.GET,
            }),
        }),
    }),
});

export const {
    useGetAllCustomFieldOptionsByTypeQuery
} = customFieldsApi;
