import CircularProgress from '@mui/material/CircularProgress';

type IProps = {
  loading: boolean;
};

const Loading = (props: IProps) => {
  return props.loading ? <CircularProgress color="success" /> : <></>;
};

export default Loading;
