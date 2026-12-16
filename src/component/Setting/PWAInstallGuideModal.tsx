import { IosShare } from '@mui/icons-material'
import {
  Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
} from '@mui/material'

interface Props {
  open: boolean
  onClose: () => void
}

function PWAInstallGuideModal ({ open, onClose }: Props) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>홈 화면에 추가하기</DialogTitle>
      <DialogContent className="f-col-8">
        <DialogContentText>
          1. 브라우저의 공유 버튼(
          <IosShare fontSize="small" className="align-text-bottom" />
          )을 누릅니다. 보이지 않으면 메뉴 안에 있습니다.
        </DialogContentText>
        <DialogContentText>
          2. &lsquo;홈 화면에 추가&rsquo;를 누릅니다.
        </DialogContentText>
        <DialogContentText>
          3. &lsquo;추가&rsquo;를 누르면 설치가 끝납니다.
        </DialogContentText>
        <DialogContentText variant="body2">
          카카오톡 같은 앱 안에서 열었다면 Safari로 다시 열어주세요.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button size="large" onClick={onClose}>
          닫기
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default PWAInstallGuideModal
