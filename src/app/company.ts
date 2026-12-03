export const company = {
  name: "ЕМ ГРУПП",
  phone: "+7 (922) 438-52-48",
  phoneHref: "tel:+79224385248",
  email: "emgroup@mail.ru",
  city: "Тюмень",
  address: "ул. Пермякова, 17, офис 405",
  mapHref: "https://yandex.ru/maps/?text=" + encodeURIComponent("Тюмень, ул. Пермякова, 17, офис 405"),
};

export function emailLink(subject: string) {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;
}

export const operatorPhoto = {
  path: "/equipment/hero.webp",
  alt: "Оператор работает с сенсорной панелью промышленного станка",
};

export const photoCredits = [
  {
    title: "Оператор у панели управления",
    author: "Shixart1985",
    source: "Worker_interacts_with_machine_control_panel_in_a_manufacturing_facility.jpg",
    license: "CC BY 2.0",
    licenseHref: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    title: "Панель промышленного оборудования",
    author: "Shixart1985",
    source: "Control_panel_displays_settings_and_data_for_industrial_equipment.jpg",
    license: "CC BY 2.0",
    licenseHref: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    title: "Компоненты шкафа автоматики",
    author: "Bridgeland Copyright",
    source: "Typical_contents_of_a_control_panel_for_automated_equipment.jpg",
    license: "CC BY-SA 3.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    title: "Контроллер SIMATIC",
    author: "Oleg Yunakov",
    source: "SIMATIC_S7-150.jpg",
    license: "CC BY-SA 4.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Преобразователь давления",
    author: "ZianMan",
    source: "Pressure_transmitter_SIEMENS.jpg",
    license: "CC BY-SA 4.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
];
