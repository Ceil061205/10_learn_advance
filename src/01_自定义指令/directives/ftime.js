import dayjs from "dayjs";

export default function directiveFtime(app) {
    app.directive('ftime', {
      mounted(el, binding) {
        let timeStamp = el.textContent;
        if (timeStamp.length === 10) {
          timeStamp = timeStamp * 1000;
        }

        timeStamp = Number(timeStamp);

        let value = binding.value;
        if (!value) {
          value = 'YYYY-MM-DD HH:mm:ss';
        }

        el.textContent = dayjs(timeStamp).format(value);
      }
    });
}