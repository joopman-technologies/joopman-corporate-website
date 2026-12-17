import { useState } from 'react';
import { useCms } from '../context/CmsContext';

interface JoopmanLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  responsiveWidth?: boolean;
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/JOOPMAN_Flat_Transparent_c1cc6a69.svg';

/**
 * Official JOOPMAN logo using the authentic vector asset:
 * /assets/aistudio/JOOPMAN_Flat_Transparent_c1cc6a69.svg
 *
 * Features:
 * - Transparent background
 * - White skyline arch & skyline silhouettes
 * - Bold JOOPMAN wordmark
 * - Signature red (#E60012) and green (#008A58) accents at the terminal of the N
 * - Exact responsive sizing:
 *   Large desktop: 290px | Desktop: 250px | Laptop: 210px | Tablet: 170px | Mobile: 135px
 *   height: auto and object-fit: contain
 */
export function JoopmanLogo({
  variant = 'light',
  className = '',
  responsiveWidth = true,
}: JoopmanLogoProps) {
  const { cms } = useCms();
  const [imgError, setImgError] = useState(false);

  const customLogoUrl = cms?.contact?.officialLogoUrl?.trim() || OFFICIAL_LOGO_SRC;

  const sizeClasses = responsiveWidth
    ? 'w-[135px] sm:w-[170px] lg:w-[168px] xl:w-[210px] 2xl:w-[260px] h-auto object-contain select-none shrink-0'
    : 'w-auto h-auto object-contain select-none shrink-0';

  // For light variant (default across header and footer on dark backgrounds), render the official SVG asset directly
  if (variant === 'light' && !imgError) {
    return (
      <img
        src={customLogoUrl}
        alt="JOOPMAN"
        onError={() => setImgError(true)}
        className={`${sizeClasses} ${className}`}
        loading="eager"
        decoding="sync"
      />
    );
  }

  // Inline SVG representation using the exact paths from the official asset, with fill adjustment for dark variant
  const mainColor = variant === 'dark' ? '#0B0B0C' : '#FFFFFF';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 2172 724"
      role="img"
      aria-label="JOOPMAN"
      preserveAspectRatio="xMidYMid meet"
      className={`${sizeClasses} ${className}`}
    >
      <title>JOOPMAN</title>
      <path
        fill={mainColor}
        fillRule="evenodd"
        d="M1137 322 L1137 597 L1225 597 L1225 468 L1279 561 L1282 563 L1335 563 L1356 522 L1359 520 L1362 512 L1388 468 L1389 597 L1546 597 L1569 543 L1674 543 L1697 597 L1856 597 L1855 469 L1857 462 L1908 530 L1961 596 L2039 597 L2040 594 L2040 321 L1977 320 L1973 322 L1972 460 L1908 378 L1899 364 L1863 321 L1772 321 L1770 323 L1769 540 L1750 494 L1747 491 L1731 452 L1726 444 L1690 356 L1676 326 L1672 321 L1588 320 L1579 321 L1576 324 L1482 532 L1480 529 L1480 321 L1390 321 L1349 383 L1312 444 L1268 370 L1235 321 L1141 320 Z M1620 404 L1622 405 L1630 428 L1651 476 L1650 479 L1591 478 Z M1132 386 L1128 371 L1123 361 L1107 342 L1086 329 L1061 322 L1041 320 L887 320 L874 321 L873 332 L870 334 L869 287 L865 285 L865 248 L862 245 L863 223 L868 187 L853 190 L839 185 L825 186 L820 189 L805 187 L809 218 L807 285 L796 285 L794 283 L796 142 L785 140 L790 112 L775 112 L773 110 L771 59 L767 26 L762 80 L760 84 L759 111 L742 112 L744 133 L747 140 L735 141 L735 275 L732 276 L726 274 L728 249 L726 227 L723 217 L717 207 L692 182 L696 194 L694 196 L690 194 L690 178 L688 195 L675 202 L664 213 L657 225 L656 224 L657 169 L651 165 L648 144 L646 167 L613 184 L614 271 L610 274 L610 285 L601 286 L600 166 L597 163 L597 154 L592 144 L581 138 L579 119 L577 123 L577 138 L568 142 L563 149 L558 170 L559 181 L556 183 L556 272 L550 272 L550 260 L542 247 L541 234 L537 252 L531 260 L531 272 L525 273 L524 364 L537 351 L567 327 L603 307 L634 295 L660 289 L688 286 L711 286 L745 291 L786 304 L815 318 L836 332 L868 361 L870 338 L872 338 L871 433 L864 408 L854 387 L832 360 L796 333 L764 320 L748 316 L711 312 L682 313 L651 318 L615 332 L588 349 L571 364 L552 389 L538 420 L530 397 L520 379 L502 358 L479 340 L454 327 L429 319 L398 314 L372 314 L349 317 L324 324 L299 335 L279 348 L258 367 L245 384 L237 398 L231 412 L230 419 L227 422 L226 321 L138 321 L138 466 L134 491 L128 502 L117 513 L104 519 L88 522 L65 522 L46 519 L39 561 L40 564 L36 594 L79 601 L121 601 L150 595 L178 582 L195 569 L210 547 L221 519 L226 486 L228 488 L231 504 L240 525 L255 546 L268 560 L293 579 L324 593 L342 598 L369 602 L406 601 L430 596 L460 585 L492 565 L514 542 L531 513 L537 494 L550 525 L561 541 L584 564 L615 584 L648 596 L675 601 L719 602 L737 600 L745 597 L756 596 L789 583 L816 566 L827 556 L847 534 L862 508 L871 477 L872 596 L962 597 L961 509 L972 507 L1025 508 L1052 505 L1076 498 L1098 486 L1107 479 L1121 463 L1129 447 L1133 432 L1135 414 Z M961 388 L963 386 L1013 386 L1033 392 L1045 406 L1047 419 L1043 431 L1032 441 L1021 445 L963 446 Z M675 387 L691 383 L712 383 L735 389 L751 399 L762 410 L774 431 L779 456 L775 479 L763 500 L752 511 L745 513 L746 514 L743 517 L731 523 L713 527 L689 527 L665 520 L645 505 L634 491 L629 480 L626 466 L626 452 L631 429 L640 414 L651 402 L661 394 Z M378 383 L400 385 L420 394 L428 400 L441 415 L448 428 L453 450 L453 463 L449 482 L440 497 L430 508 L417 518 L403 524 L389 527 L363 525 L341 514 L330 504 L322 493 L315 476 L313 464 L313 447 L319 425 L329 409 L345 394 L362 386 Z"
      />
      <path fill="#E60012" fillRule="evenodd" d="M2041 320 L2041 597 L2076 597 L2076 320 Z" />
      <path fill="#008A58" fillRule="evenodd" d="M2119 320 L2078 320 L2078 594 L2120 545 Z" />
    </svg>
  );
}
