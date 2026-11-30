import { ClipLoader } from 'react-spinners'

const override = {
  display: 'block',
  margin: '100px auto',
}

const Spinner = ({ loading }) => {
  return (
    <ClipLoader
      color='#dc2626'
      loading={loading}
      cssOverride={override}
      size={150}
    />
  )
}

export default Spinner
