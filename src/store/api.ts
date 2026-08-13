import { createApi } from '@reduxjs/toolkit/query/react';

import { sharedHttpBaseQuery } from './baseQuery';

export const api = createApi({
  baseQuery: sharedHttpBaseQuery,
  endpoints: () => ({}),
  reducerPath: 'api',
  tagTypes: [],
});
