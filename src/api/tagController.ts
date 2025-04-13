// @ts-ignore
/* eslint-disable */
import request from '@/request'

/** getTagList GET /api/tag/list */
export async function getTagListUsingGet(options?: { [key: string]: any }) {
  return request<API.BaseResponseListTag_>('/api/tag/list', {
    method: 'GET',
    ...(options || {}),
  })
}
