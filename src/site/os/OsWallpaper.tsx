import { asset } from '../asset'

export function OsWallpaper() {
  return (
    <img
      className="os-wallpaper"
      src={asset('/media/os/wallpaper.jpg')}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  )
}
