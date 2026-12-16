import { useSettingSlice } from '@core/store/settingSlice'
import { KeyboardArrowDown } from '@mui/icons-material'
import { Box, Collapse, Typography } from '@mui/material'
import classNames from 'classnames'
import { useMemo, useState } from 'react'
import SongCard from './SongCard/SongCard'

interface SongListProps {
  songList: Song[]
  scrollBody: HTMLElement | null
}
function SongList ({ songList, scrollBody }: SongListProps) {
  const { setting } = useSettingSlice()
  const isRandomOrder = setting.orderBy === 'RANDOM'

  const orders = useMemo(
    () => (
      isRandomOrder
        ? songList.map(() => Math.round(Math.random() * songList.length) + 1)
        : []
    ),
    [isRandomOrder, songList.length],
  )

  return (
    <Box className="f-row-start-8 pt-8 sm:!items-stretch sm:min-h-[8rem]">
      {songList.map((song, idx) => (
        <SongCard
          key={song.id} song={song}
          scrollBody={scrollBody}
          sx={{ order: orders[idx] }}
        />
      ))}
    </Box>
  )
}

interface Props extends SongListProps {
  title: string
}
function SongGroup ({ title, songList, scrollBody }: Props) {
  const [open, setOpen] = useState(true)

  if (title === 'undefined') {
    return <SongList songList={songList} scrollBody={scrollBody} />
  }

  return (
    <Box className="f-col-2">
      <Box
        className="f-row px-8 py-4 sm:px-12 sm:py-8 -mb-4 z-10 sticky top-0 bg-yellow-200 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <Box className="f-row-2">
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
            {title || '그룹 없음'}
          </Typography>
          <Typography variant="subtitle2">
            {`(${songList.length})`}
          </Typography>
        </Box>
        <KeyboardArrowDown
          className={classNames(
            'opacity-70 rotate-0',
            { 'rotate-180': !open },
          )}
        />
      </Box>
      <Collapse in={open} timeout={{ enter: 200, exit: 100 }} unmountOnExit>
        <SongList songList={songList} scrollBody={scrollBody} />
      </Collapse>
    </Box>
  )
}

export default SongGroup
