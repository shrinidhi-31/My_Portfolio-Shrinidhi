export type RouteId =
  | 'overview'
  | 'work'
  | 'about'
  | 'beyond'
  | 'contact'
  | 'case-rushpass'
  | 'case-taskflow'
  | 'case-vaccination'
  | 'case-medverify'
  | 'case-compliance';

export interface ScreenMedia {
  src: string;
  title: string;
  shortLabel: string;
  tag: string;
  fig: string;
  caption: string;
}

export const STUDIO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCucCPghTp9WbYO2zJzmUxOrvaybKpY3ntG9xS4zw_KkfCBRTIlavL1dPft3HoDK_EBY5WFu1kU3qTcEsOtxv-LgxoJLAZw5vdeK9BkwyZs4Xf2b8mWZ77FRmAWyb_Cb2K65NC3a6Uw8yx5wDWykhW7mJN1vOlf7FbEs1Klapn4g8g_8qJdU3hG5bRKUOIDzZ70l2Sjsk95Q4bFfvKmUUlpWKiHTupTt6rQnhBqJeNjfextVyofiTKXWw';

export const AIFI_EVENT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrChf1_6pxfVo1zD7ogC5hkEJV-PZleuHgUMDL8gDp2Kg---qewMF-Bs3LrOV1eWIXEYbqJSVp5dm1m_AbWqd2XrGaeeM3xKpWUu3xT6kdRAsFcA_Bdw65e3zB5bPFQz5MJxL2v3aA8suJ2TqRBT9xa7ojaYweFtj5uLZTwgEcwGFnhA43-agzl85BjPb6dxXNxF59JdZTiueQK7eiaMMuHIGJxJiWtRC8FvqHaMEeSyHqKX2vQgYZVP-Q';

export const RUSHPASS_SCREENS: ScreenMedia[] = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBdvTrV4_2tfDS8faKuYS3wvtvAo0-R0MRguE_0M7mtkXEiXtH2bf4JxbRnNIHUyfFlexfoLTvYvshXF4r2sbuwHatHjfhgyC1UXd_LTt8OjG8UqbAon_kL6CY4Fxmqtt75BqHVe29S_009ZTfixwkvcNfSuHJhOITE67dBqccuHWfdptNgalhKD_nBngNuYZqHouDZVdQDmrITNgqUd86xTWrsWUBWuQx_p2YkqIZWi2UtvXHlGvgq3Q',
    shortLabel: '01 Home',
    tag: '01 / 11 — PASSENGER',
    fig: '01 / 11 — PASSENGER',
    title: 'Passenger Home & Crowd Radar',
    caption: 'Route search, frequent corridors, and live occupancy preview before boarding.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDOzp-uBrrjgKjQPWOjy3OOWCliOTZVOr1konbgoq9kLFQ1sV_mjxANr1qPcQihS0EXO5Zba8FQUkJWQAp0Bpd5J-ASr7czlCwkcjyfCDZuwRNdEG87iFhGYej6lBLoIiAB19U_ZrOrC3dyZEZ7BUDvGmkQ7Ypj463ijW6w06pytdTyZ2C9XT_LQKX_MzgC491wENbWU_akZ94slNrGutYMdR_N1r-ZMHPX_YALWMrZYqm-SAd90A2YXg',
    shortLabel: '02 Buses',
    tag: '02 / 11 — PASSENGER',
    fig: '02 / 11 — PASSENGER',
    title: 'Available Buses & Crowding',
    caption: 'Compare approaching buses with live occupancy percentages and recommendations.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrA-wj0kWsGqK7xB4y0CPj7luIyqnzBTrhfH98l0EP2iIg9LCsddROWBtysY_bcktzBGJRqLZtCkV-Y25gQRJ9fzgtM1U1ae0ubDs0ZVNIlssFYD_rfFtTpKa6E2hNhwW7uQiteZ_Jx4ieKIlV9c5m6crTs_epATLbih7hZS_ET6Mnb5rT6ek9LgviSm45Qjko_OnV5IezwwZDXqB7Y24zUxe-5R6BMOHeuhn-DwnUWDjXn2GRqrOipssA',
    shortLabel: '03 Details',
    tag: '03 / 11 — PASSENGER',
    fig: '03 / 11 — PASSENGER',
    title: 'Bus Details & Corridor Stops',
    caption: 'Live GPS sync, stop-by-stop timeline, and passenger count selection.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBGt6l2LLJ7pbkbTJiFW1HtNUChwmgF0fM16Wmz2_EyR2AxZ6uG76FmzsgCNAW_ZAt8cUeWPJfgcoqJ2pC68NlWqsgqGbWyio6JubohqWr7XMX3TJdKUBVuyEEKA3S15Sz-5tGNbQoBIQhjZsvGWMvaQjhuocp9Hnngd5koc37IGLIJMfFsdOeRQl9X-2uzHC9fAZpX8Z_SbvKJcYRB9LiCq-1Jzkux1lzv6TrKj3_RMFUIoddy92n07Q',
    shortLabel: '04 Checkout',
    tag: '04 / 11 — PASSENGER',
    fig: '04 / 11 — PASSENGER',
    title: 'Confirm Journey & UPI Checkout',
    caption: 'Fare breakdown and instant UPI pass generation.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD7nntLoLs40ENfYA_YP4XV0LNp6_jI_TIMFpG26SkhMhoTfOj_WNDWEG90ALxH7mWb9qn_Y8Dx6KOqIGqL_fmtTSy4vYee_U3k5h48axIfShxOa1ouAwvSNpjlgarXsj5ZTPLyQLTFg5pk_W3y4jMCbARq4PWI8E9UHHpw05F84Z5QCDHNNP69mrS-2jMCzuR6sRmgGQbf3_r4_l0GQWukhrFlxEEsnxsIFZKWuGbYpu--bjrcalF6',
    shortLabel: '05 QR Pass',
    tag: '05 / 11 — PASSENGER',
    fig: '05 / 11 — PASSENGER',
    title: 'Digital Bus Ticket (QR Pass)',
    caption: 'Cryptographic transit token with optical QR code for conductor scanning.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBfjYrZ8imQccMqVmPo_KSObABGKVuUR1Kq7n9PbC6jKSx8Qwp3a2HzSO3TSTnpeEium9tG7Jm4MuIclRWKBk4KY2UIcoolCPNHN5JnwoJM48ynGVVGe9xJ9FOUJtwI03T2OnR8wWUwyPTr-eUQctJf-xmyjCy4SIkDRRrqlVXBluv3y2RXHSwVdwYUJW7W9bUTAca4AqjY2wZaDGMa36lfXcsw_g9ScF2ikol0xmNvo7DfsdVsdIbE',
    shortLabel: '06 Wallet',
    tag: '06 / 11 — PASSENGER',
    fig: '06 / 11 — PASSENGER',
    title: 'My Tickets & Smart Wallet',
    caption: 'Digital passbook with active ride, completed trips, and offline pass guarantee.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDuZEN8v_hrP_XSnATLNBrhcOnhgB8XcksSUCyGzHGrwWkalCvr0M3AZTEFJT5qGZZUrCugpdGn6ToTeqxAggkJ8usN4sV9VY4rDBYIXll1qpKQCxwCceu2GyHQyUX-T3Es7WYLQDE9kT7Sg4jkIaEQFAH3tcwyb7tHUsmPlCNMQZ8xLmCRmoZq8D14TkiMWIhp1K0QQ98qUWRL6WOEPMDN5RCiXvUEcROu3zwkR6IHrofzPLbJdfCfNw',
    shortLabel: '07 Verify',
    tag: '07 / 11 — CONDUCTOR',
    fig: '07 / 11 — CONDUCTOR',
    title: 'Conductor: Verify Ticket',
    caption: 'Optical QR scan zone paired with manual ticket ID backup verification.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDOKALMUqtGf6MDFwkefgu9k7FmPuj7Mu-qBvuKYjgczvojF91FwH1SYEjXX_2ZWQf67_OSGU8S9hT_uCk1aWv4FOLaEeDS_7BbblEDaDqZpIeIQAKDoqom1U-BFvfg4p7e-GIhC-VSGRIP-W7kQqZR_0kk9hlRNNyDlJSEEcKAhq5mlIp6vT4Yd2F3pQpU9ypaab3bcnuF47LE9Pf0-hg_0OmxftYZCv8OIoNvGov05iE8WQ_Af4IVqg',
    shortLabel: '08 Occupancy',
    tag: '08 / 11 — CONDUCTOR',
    fig: '08 / 11 — CONDUCTOR',
    title: 'Conductor: Manage Occupancy',
    caption: 'Live load status with quick +/- boarding and alighting counters.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC-8YwyBOFTqpGvGOB4Z4GN9x1MWNoqduwg-EPPcRBhms-6VIdat9EUuM3V7x0c9axO3S74FjsembE6t1JA4NAj62G6Y6-YTghxc3zTuIJPeEsmE_-UwPtLnaZY3y0xwdCiwz_YLMkZpKK7EK0Gl1i-X0TW-nwnXCxWtxlFzjdYnd-ngCcOaf-Wswomkt_DTa2hL7zgzLv5bsyg4fTvMeN3cjUlPl9r-nxR0udtt5CHPQC6LdzaSm0wOA',
    shortLabel: '09 Duty',
    tag: '09 / 11 — CONDUCTOR',
    fig: '09 / 11 — CONDUCTOR',
    title: 'Conductor Dashboard',
    caption: 'On-duty overview with live capacity, ticket stats, and quick duty actions.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCKJwNxnxsMRjZdoUmLQJGVRztBWQxFTHbrMT9JIih2g_79nfliUIZ4mbIdQkRjTmmkGfR1OjWM6BLm7-mwUI9u0RCJo_dfMI1-vIVXwpw5gMToMQH0LyfRQNMoCrfoiwUB4Zx7zkypEv9jTSoRuMbpfzxeu0fxh8TTHq24Dc_jK9u83X6-PlSZa3eqTq8eEntXINdVX4lh44yFcHxwaJ7GSVh7o_1yowkXS6nvnzaWoujFwE2zSVVbmA',
    shortLabel: '10 Monitor',
    tag: '10 / 11 — CONDUCTOR',
    fig: '10 / 11 — CONDUCTOR',
    title: 'Conductor: Route Monitoring',
    caption: 'Corridor crowd alerts, stop timeline, and vehicle load balance.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAoHcYvLn33QQ5RhwunPJ14J3WPc9U90eQ_fgHn-Dzmqu-G_MknEgW-bVKcdNVFMnGbh91bimcQodujRPBGzDSe9zfcOIkYcztDEG1dB_ssoZYsp0JPFppxn6wKW6CbtyXFKWXWaM1z3bP7ioqCuL311QaReqis4tAolQ0oawnK7SR78WAd3mWFXN4RFSoO2qXYFS44UF99Htg-X2BKR8ct-impDwKUbDOJCHrp7wsBWxi7mGfIKX7agg',
    shortLabel: '11 Valid',
    tag: '11 / 11 — CONDUCTOR',
    fig: '11 / 11 — CONDUCTOR',
    title: 'Conductor: Valid Ticket Audit',
    caption: 'Ride authentication and conductor audit sync confirmation.',
  },
];

export const TASKFLOW_SCREENS: ScreenMedia[] = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBjDWPJCb-iec01nmPgDG0z26Nl20xjE9QsSFvkWo1ZoAzUTZ4jXBk533bkIS7khBor30vPdK0liSAY0XN8w7bMaQaLJ5PJnJFxOQ3xjd7roCnG5rBWRJE6mucOkTMJoQN_BS0E-GOei5bocgUcj1Eo5zK1tienszP_2q-q1UxMRtgtM96RtzI0IcC-Zv6FbmwkaMtFBxvhpI_qKsRo96EdBOUtbkLltPktFBxa4pwhIIzMarYA8n6xWQ',
    shortLabel: '01. Dashboard',
    tag: '01 / 08 — TASKFLOW',
    fig: 'FIG. 01 / 08 — DASHBOARD OVERVIEW',
    title: 'Dashboard Overview',
    caption: "Main workspace showing daily task totals, completion metrics, today's focus, and recent activity.",
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDqbnMG70zK6y0JKYRxoM6l42jolW8bDZUiBkp8m8eTSb6Xo1wwTiD4kaMfz8o2SHbPFuD4Oc8egp0mXLb5n7ss6atHvzdquOmcRfDEKUovo5t_m9DhYs5ZLgV66tRxlyJJ1rIvyJWRSkb5tXvrW_p3JIFOJHzgwHF0NZhUX-wVUL9YgF6VC8wuAPDP0-yeXWGxmml2T0UCEA4tN34cSs3M_97CTM5oMQdADrqRAfNxgNk3eS1Np7RnCw',
    shortLabel: "02. Today's Tasks",
    tag: '02 / 08 — TASKFLOW',
    fig: "FIG. 02 / 08 — TODAY'S TASKS",
    title: "Today's Tasks",
    caption: 'Focused daily progress tracker with completion percentage and caught-up confirmation state.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBOEHb1HPTuDAJRLIJYpy2CJt30KzQbwgxUCg3PxKACJCdWxf0YjoqizsirAioJZ615ZwdVqxPKRLx3PSI0TgdiYaONr2DGFgeW3D_vhD4-lftYleJQ2f0JMT9EzhNaLt4BcZKaoIHgTHK1OgRVhrNyThOSbDzBM8LeTPzm7hUZU9IHAr89ey_YmdeB8pBLTEA8plf2-KrjtbB-2zSayhVcX8Ztl7ajHo0UieeJQf5B4R05k4EPDIIzGA',
    shortLabel: '03. Upcoming',
    tag: '03 / 08 — TASKFLOW',
    fig: 'FIG. 03 / 08 — UPCOMING SCHEDULE',
    title: 'Upcoming Schedule',
    caption: 'Chronological view grouping upcoming deadlines by Tomorrow and specific calendar dates.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD26bFRzlcXpibssVOIiVfTbsQgbDUQkT1U8UTSNIlWR5YBH0mQVs1uLz2UO1M8dzw1Gdrk-9ZK-5th_ZjR-kjCeFdCkPbZ5X9ehVaE84FOuhESWdYkAifPgqLE_bPEF7G8LxfTu9LKBNjIf5fVZch6IYbl4XXTjtC6nUjsZZJYjz8ATwKLDXLZxBUTj0O_nJp7skRlK19c7ROlUo7Zr7alWw-szu89oZ8tNrjC0Qryj2tpVuGPKF--Fg',
    shortLabel: '04. Completed',
    tag: '04 / 08 — TASKFLOW',
    fig: 'FIG. 04 / 08 — COMPLETED TASKS',
    title: 'Completed Tasks',
    caption: 'Archive of finished tasks with completion rate summary and one-click restore to pending.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDpey8KDKM1zzCk0BKv2MsZkChWWbjStC2gXhuYOiGhAUybUfnnqVBScf8VMbfgBtq1csZvMJXt89IOIEXobN1FFfFtu2n91I-1jjU2_zbk05QpsA8EyCTyYAJ9z7-JlxwuVpD6Ux6A2fFz9CX3tYUKhGHiV-ptgpEX9L2N_Wii15AIVF47_8hsy95bi0X6lnNrySJ4N3Zg7zzTl6HZeI2gFDEfSToAtEqBAhXUIchAN4bcCWkObYH3',
    shortLabel: '05. Settings',
    tag: '05 / 08 — TASKFLOW',
    fig: 'FIG. 05 / 08 — WORKSPACE SETTINGS',
    title: 'Workspace Settings',
    caption: 'Account management, notification toggles, appearance preferences, and sign-out controls.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD8hd89Pd3mW74po1zCk9fGbhN2wfZqVc1tIwUDjbjbcm36kSYFovbuL2qMHCHCpnJ9swNozpQ4MPl2i36zrzWlFPdIQnotVBYyBKiiWiPMyDmo6RcJNfGNHq-tVwW7YIb7APBTcpApWvRHjCDMTQ21iaxJcC0AKvNbeGJ3ytn9So2B0fvjc1G9E1AGzGsAt5dnw1KiO2pjPSrZMYNpzTuczm96l-v3xWAhtYEv5pfJkIQdwGMThdkPZw',
    shortLabel: '06. User Profile',
    tag: '06 / 08 — TASKFLOW',
    fig: 'FIG. 06 / 08 — USER PROFILE',
    title: 'User Profile',
    caption: 'Profile overview with Edit Profile and Change Password actions.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDyaGBRxiPk81fuedXh83ymd1hof9Fs5bPjCZpKzctTXT7Zj2GsslEJQgwz3YwlrcGx0SMu1OY_OkkIp3SokjEjzGZAnpDGgAUWZV_tAPgsR8fpIfGkgbDp8AdmdHgVOO314Jj8HU6fb2gkjTqkKCdYoYGZdJbnsMvIM3LoE284h-ZhLeAnJSs54Z-VsTjZZvG3wc1iCEXlYkDHWJtVCGzizd-orNc3PUO88U_b8Q8DV_umkRcOkQob8w',
    shortLabel: '07. Add New Task',
    tag: '07 / 08 — TASKFLOW',
    fig: 'FIG. 07 / 08 — ADD NEW TASK',
    title: 'Add New Task',
    caption: 'Clean creation form for task title, description, category, priority level, and due date.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB9KWLrEbdtOuMTJuWEw3dj_hLAmr3bfDBB0nQErI1J39MKV1CYJ8_2ropt9GVdXPS6PGPbgYgUaJVZdyiueVhLjKxcYRTzELGAINeqzrACwAN1F8JpWv9zOMRVvOcyHkkJXDxWNbxGRfK_H-eR4__yM2a7V8HrYJm85SWaoKQI3nCmkCN0I4sLK8JWKNCNveQrim3dtxv3rJXVc3BpSg4KwdX12aI_UmEf-n-XEhQzO_HD3c45Q8qbyg',
    shortLabel: '08. Task Details',
    tag: '08 / 08 — TASKFLOW',
    fig: 'FIG. 08 / 08 — TASK DETAILS & EDIT',
    title: 'Task Details & Edit',
    caption: 'Detailed task view supporting inline field editing, status badge, deletion, and saving changes.',
  },
];

export const VAX_SCREENS: ScreenMedia[] = [
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrA91WaBlFsl0BprHrdlF0Osuc3HYkYi1ZQFBk_Acu42E8AThu2F1IPAy5ZBXlKdSYwyXhHAriekFM_mmRNBfXCm6Z1bUprGgkbc19s89tnhu4fEQZbnKN0gPuIAyhd6xV73aEiTN8d8egNuCkAGmAGOiTP52yM04xpniqJA1ztIblmCdV1GTiFididBCCGbw7j2i6kKwLt2MRnBhFkdtstVRM6omzG3cBCVZ2MDiPCwpTGq0J79xnWt',
    shortLabel: '01. Landing & Overview',
    tag: '01 / 08 — VAXCARE',
    fig: 'FIG. 01 / 08 — VAXCARE LANDING & OVERVIEW',
    title: 'VaxCare Landing & Overview',
    caption: 'Public landing view introducing VaxCare with upcoming dose summary and quick entry actions.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB3GKPOtTxw--4D1SAGyhAZsZA9ITMhDwtBsXMkhva8T4OoXVWuXSyRk8OtGNOzm82OB4Ec7sAA4izWMLGdh2QenbWC5UpqIGF5yn2k0zMk-43iHUehUOnkKAf5Zz0KX-_KBPMIxChViPH3ErP_xGs5PdQh875b_4Kf7rXc-lo2DVxJ-Cl17TXdj94_PVqE8t14NfSLHfTHD6NTZt-xh4PKyQ4QXWRjk67JvDPXA-1zeuPZb0PGIxhuGA',
    shortLabel: '02. Patient Login',
    tag: '02 / 08 — VAXCARE',
    fig: 'FIG. 02 / 08 — PATIENT LOGIN',
    title: 'Patient Login',
    caption: 'Clean authentication card for returning patients to sign in with email and password.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAqa-yEPhr6IWZ99UoJGOHflxg51uvuS48VmuKOGDisGdBpbKdHVrYIoDILBoz-7PVQ5LHeQqNlKnlYd_kzsC-atwdO5AVr30LMamjvk5BAIl9kmKmU-LIM7g9bmFrhu0HDZ0jHq3OG7oTsVRpSWj9Ugl08GjUVdpe0w2xfFYoPeuWZTBsccsei7jxu-izW9Jg5zflwcYQfDhAeilI7EYIYD-h8aJX9jf-Eryzrngqs5uOyFaEHo3JQfQ',
    shortLabel: '03. Registration',
    tag: '03 / 08 — VAXCARE',
    fig: 'FIG. 03 / 08 — PATIENT REGISTRATION',
    title: 'Patient Registration',
    caption: 'Account creation form capturing full name, phone, email, date of birth, gender, and address.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBHc9lVQM7aDyp1iewiVTIwyfN2nzBtvc7OTImyErpLafSBUYgT_Nc1oLdGMHdqfPt2aF5X59qLp3y-KOOgSmh7ZoYZFHrHQ0RUJY_T8LOsB9AewzJrfTb277pAjuEa6gQj01QVyuHz3X56PjXeLHWLG1N1v5v6bDhsizCKcIZnqWcRfzLmeOPKyZtywad04NWVpBAuALbOGK_WGR82yqmgysDeuqe4frtlU0yftPtT4mtfh5BbihqA',
    shortLabel: '04. Patient Dashboard',
    tag: '04 / 08 — VAXCARE',
    fig: 'FIG. 04 / 08 — PATIENT DASHBOARD',
    title: 'Patient Dashboard',
    caption: 'Central dashboard with quick actions and a step-by-step Vaccination Journey progress tracker.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAIJAvAYNNxyQOhofCzaKFd2zo1Q-Fu-1jijjORWVC-fP0Y1ldM9FrhPDnQTimqMrl1vULnwU4rS2XlWOSeBG_lVZbqW_kbQi6qfEvPpWBoN0wsRji8BpoX9AIjNgeMhsArJ-5-vbRakMfkUJH5wzlQwrEmkVUUjI-5cr3F7f8rysJgTir9mJ382xaiWFThCpOmuONcZWQ6SVx8n4Xe-bWNSUVmnSo0FPGyVd1NlDv6QvCQu8mjJld6cQ',
    shortLabel: '05. Book Appointment',
    tag: '05 / 08 — VAXCARE',
    fig: 'FIG. 05 / 08 — BOOK A VACCINATION',
    title: 'Book a Vaccination',
    caption: 'Guided four-step appointment booking flow for selecting vaccine, centre, date, and time slot.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAMjuV2BejkSUVQk89UxAabEEklYdwOiKVCKxzCsYiLdTh-X4etLzbWFOSSWXxLIJ6J_km8TK4QijDi43KvC3gWYribaXpQGfw7cPQXDe5s9udYLNojfW12MltT45Y1BEu_0Om82rssxppdjiPjNyR_Tvc7-NToRnsSwjxaXX7Pw0BLhHFUGAJkEeRcOmWFsrqN6t3Idni_AJrVN1UKzdDeWxTIaYRVqbj3FMaMqBiPRn_btyaNGb1ADg',
    shortLabel: '06. Health Records',
    tag: '06 / 08 — VAXCARE',
    fig: 'FIG. 06 / 08 — VACCINATION RECORDS',
    title: 'Vaccination Records',
    caption: 'Health record summary showing total, completed, and upcoming doses with downloadable record support.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCyIyFlmtRj0PnCoSTzPN5Sbv9PwIc9j9LJh54svQuESOhX3TbR3D9vYOA6LWaoOeZ_urVUYrIrmsOEPADX-CF9YKb98qbOwjRZXV_p-xhqjLdobs-3IqjCBCHD3sDI-IeER9MFxasK9tKszSqzM_Tgz7ixm65h0FL9unIY2eqW562Z7CcYLjmQ2jOMEygiPdwCiGmjAKiZPBHw2HIBDQUhQPpV1w2HZfoGv9soIPn99XiCTt9-XbZh',
    shortLabel: '07. Center Finder',
    tag: '07 / 08 — VAXCARE',
    fig: 'FIG. 07 / 08 — VACCINATION CENTER FINDER',
    title: 'Vaccination Center Finder',
    caption: 'Location search interface to discover nearby vaccination centres by city, area, or PIN code.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCiaWKYnkKHs5g36Th2imzasxvAF6kbg52m0aBYI9ClLEb1M2Gu7_tsHMM1kqZsDQ_8SdpHF7rNkNKL-ema4IzZYNet0Ffl82w7LR0K4PpzI0Fb61JgGJ4IIYpUwYCuoDA3T7XVu1utloeXSjuLF27pPZUzZYlBQ8aFIvdSJJzDTii2aDNjjQk56EYijna3xS4CdjF7klYzdEU3BozwVlc5zWPmt7mLqfF3iPejMqZusqjvzNtT7hoHIA',
    shortLabel: '08. Dose Reminder',
    tag: '08 / 08 — VAXCARE',
    fig: 'FIG. 08 / 08 — SMART DOSE REMINDER',
    title: 'Smart Dose Reminder',
    caption: 'Reminder scheduler allowing patients to configure vaccine, dose number, and next due date alerts.',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    items: ['C', 'Python'],
    mobileSpan2: false,
    accent: false,
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
    mobileSpan2: true,
    accent: false,
  },
  {
    category: 'Database',
    items: ['MySQL', 'Supabase'],
    mobileSpan2: false,
    accent: false,
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Canva'],
    mobileSpan2: false,
    accent: false,
  },
  {
    category: 'Other',
    items: ['UI/UX Design', 'Prompt Engineering'],
    mobileSpan2: false,
    accent: true,
  },
];

export interface CertificateGalleryItem {
  id: string;
  index: string;
  issuer: string;
  title: string;
  courseLabel: string;
  dateLabel: string;
  imageSrc: string;
  alt: string;
  details: string;
  focusAreas: string[];
}

export interface TextCredentialItem {
  id: string;
  index: string;
  category: string;
  issuer: string;
  title: string;
  summary: string;
  tags: string[];
  tone: 'light' | 'warm' | 'dark';
}

export const CERTIFICATE_GALLERY: CertificateGalleryItem[] = [
  {
    id: 'huggingface-agents',
    index: '01',
    issuer: 'Hugging Face',
    title: 'Fundamentals of Agents',
    courseLabel: 'Hugging Face Agents Course · Unit 1',
    dateLabel: 'Nov 2026',
    imageSrc: '/hugging%20face%20certi.jpeg',
    alt: 'Certificate of Achievement for Fundamentals of Agents issued by Hugging Face to Shrinidhi S Badiger',
    details:
      'Completed Unit 1: Foundations of Agents in the Hugging Face Agents Course, exploring agentic loops, tool calling, and structured reasoning workflows.',
    focusAreas: ['Agentic Loops', 'Tool Calling', 'Prompt Engineering'],
  },
  {
    id: 'udemy-dsa',
    index: '02',
    issuer: 'Udemy',
    title: 'Data Structures and Algorithms in Python',
    courseLabel: '46.5 Hours · Instructor: Elshad Karimov',
    dateLabel: 'Nov 2026',
    imageSrc: '/DSA%20in%20Python%20Certi.jpg',
    alt: 'Certificate of Completion for The Complete Data Structures and Algorithms Course in Python issued by Udemy to Shrinidhi Badiger',
    details:
      'Completed 46.5 hours of structured algorithmic problem solving across arrays, linked lists, trees, graphs, recursion, and time/space complexity analysis in Python.',
    focusAreas: ['Trees & Graphs', 'Algorithmic Complexity', 'Problem Solving'],
  },
];

export const TEXT_CREDENTIALS: TextCredentialItem[] = [
  {
    id: 'ibm-python',
    index: '01',
    category: 'Technical Coursework',
    issuer: 'IBM',
    title: 'Python for Data Science',
    summary:
      'Foundational coursework covering Python data structures, analytical workflows, NumPy and Pandas manipulation, and data science problem solving.',
    tags: ['Python Fundamentals', 'NumPy & Pandas', 'Data Analysis'],
    tone: 'light',
  },
  {
    id: 'aifi-appreciation',
    index: '02',
    category: 'Community Recognition',
    issuer: 'AiFI — REVA University',
    title: 'AiFI Appreciation Certificate',
    summary:
      'Recognition for core team contributions in visual direction, media design, and digital outreach for AiFI — The AIML Club.',
    tags: ['Media & Design', 'Visual Direction', 'Core Team'],
    tone: 'warm',
  },
  {
    id: 'aifi-event-organising',
    index: '03',
    category: 'Event Leadership',
    issuer: 'AiFI — REVA University',
    title: 'AiFI Event Organising Team Appreciation Certificate',
    summary:
      'Awarded for organising and coordinating technical workshops, club sessions, and hackathon operations with the AiFI student community.',
    tags: ['Event Coordination', 'Workshops', 'Hackathons'],
    tone: 'dark',
  },
];
