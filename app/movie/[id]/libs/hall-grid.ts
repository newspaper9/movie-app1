import { STANDARD_PRICE, VIP_PRICE } from "./pricing";

export const buildRows = (hall: Hall): HallRowData[] =>
  Array.from({ length: hall.rows }, (_, rowIndex) => {
    const letter = String.fromCharCode(65 + rowIndex);
    const vip = hall.vipRows.includes(letter);
    const type = vip ? "vip" : "standard";

    const seats = Array.from({ length: hall.columns }, (_, colIndex) => {
      const number = colIndex + 1;
      const id = `${letter}${number}`;

      if (hall.removed.includes(id)) return null;

      return {
        id,
        number,
        type,
        price: vip ? VIP_PRICE : STANDARD_PRICE,
      } satisfies SeatInfo;
    });

    return { letter, vip, seats };
  });
