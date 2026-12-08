import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment";
import "moment/dist/locale/ar";
import { useTranslation } from "react-i18next";

const theme = createTheme({
  typography: {
    fontFamily: ["IBM", "sans-serif"].join(","),
  },
});

let cancelAxios = null;

function App() {
  const { t, i18n } = useTranslation();
  const [dateandtime, setDateandtime] = useState("");
  const [temp, setTemp] = useState({
    number: null,
    description: " ",
    min: null,
    max: null,
    icon: null,
  });
  const [local, setlocal] = useState("en");
  function handlelanguageclick() {
    if (local === "en") {
      setlocal("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar"); // Change the language to the selected language
    } else {
      setlocal("en");
      i18n.changeLanguage("en");
      moment.locale("en"); // Change the language to the selected language
    }
    setDateandtime(moment().format("dddd, MMMM Do YYYY, h:mm:ss a"));
  }

  useEffect(() => {
    moment.locale(local);
    i18n.changeLanguage(local); // Change the language to English
    setDateandtime(moment().format("dddd, MMMM Do YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=24.7&lon=46.5&appid=c2c69c81959b681919402d8297ceae01",
        {
          cancelToken: new axios.CancelToken(function (c) {
            cancelAxios = c;
          }), // <-- 1. هنا كان الخطأ الأول
        },
      ) // <-- 2. وهنا الخطأ الثاني
      .then((response) => {
        // Using 273.15 is the exact Kelvin-to-Celsius conversion
        const min = response.data.main.temp_min;
        const max = response.data.main.temp_max;
        const description = response.data.weather[0].description;
        const ic = response.data.weather[0].icon;
        const responseTemp = Math.round(response.data.main.temp - 273.15);
        setTemp({
          number: responseTemp,
          description: description,
          min: Math.round(min - 273.15),
          max: Math.round(max - 273.15),
          icon: `https://openweathermap.org/img/wn/${ic}@2x.png`,
        });
      })
      .catch((error) => {
        console.error(
          "API Error:",
          error.response ? error.response.data : error.message,
        );
      });

    return () => {
      cancelAxios(); // Cancel the request if the component unmounts
    }; // <-- 3. هنا كان الخطأ الثالث
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="sm">
        <div
          style={{
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          {/* Weather Card */}
          <div
            dir={local === "ar" ? "rtl" : "ltr"}
            style={{
              width: "100%",
              backgroundColor: "rgb(28 52 91 / 36%)",
              color: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 11px 1px rgba(0, 0, 0, 0.05)",
            }}
          >
            {/* City & Date */}
            <div
              dir={local === "ar" ? "rtl" : "ltr"}
              style={{
                display: "flex",
                alignItems: "end",
                justifyContent: "start",
              }}
            >
              <Typography
                variant="h2"
                style={{ marginLeft: "10px", fontWeight: 600 }}
              >
                {t("Riyadh")}
              </Typography>
              <Typography variant="h5" style={{ marginLeft: "10px" }}>
                {dateandtime}
              </Typography>
            </div>
            <hr />
            {/* Temperature & Cloud Icon Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h1">{temp.number}</Typography>
                  <img src={temp.icon} />
                </div>
                <Typography variant="h6">{t(temp.description)}</Typography>
                <div style={{ display: "flex", gap: "10px" }}>
                  <h5>
                    {t("min")}: {temp.min}
                  </h5>
                  <h5>
                    {t("max")}: {temp.max}
                  </h5>
                </div>
              </div>
              <CloudIcon sx={{ fontSize: 180, color: "white" }} />
            </div>
          </div>

          {/* الزر سيظهر الآن أسفل البطاقة */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "end",
              marginTop: "10px",
            }}
          >
            <div>
              <Button
                variant="text"
                style={{
                  color: "white",
                  border: "1px solid white",
                  padding: "10px 20px",
                  borderRadius: "5px",
                  marginTop: "10px",
                }}
                onClick={handlelanguageclick}
              >
                {local === "en" ? "Arabic" : "الإنجليزية"}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </ThemeProvider>
  );
}

export default App;
