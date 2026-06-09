import store from '../../../../store/store'
import { showLoading, hideLoading } from './loadingSlice'

export function waitControlShow(message) {
  store.dispatch(showLoading(message))
}

export function waitControlHide() {
  store.dispatch(hideLoading())
}

export default {
  show: waitControlShow,
  hide: waitControlHide,
}
