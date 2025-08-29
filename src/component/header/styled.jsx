import { Link } from 'react-router-dom'
import styled from "styled-components"
import { globalColor } from '../../assets/colors'

export const Header = styled.header`
	position: fixed;
	z-index: 3;
	top: 0;
	width: 100%;
	height: 60px;
	padding: 0px 80px;
	background: ${globalColor.headerColor};
	display: flex;
	justify-content: space-between;
	@media (max-width: 480px) {
		padding: 0 10px;
		height: 60px;
	}
`
export const LeftHeader = styled.div`
	display: flex;
	gap: 20px;
	align-items: center;

	@media (max-width: 480px) {
		gap: 20px;
	}
`
export const HeaderLogo = styled.img`
	width: 50px;
	height: 50px;
	object-fit: contain;
	@media (max-width: 480px) {
		width: 30px;
		height: 30px;
	}
`
export const ShopName = styled.h1`
	color: ${globalColor.txtColor};
	@media (max-width: 480px) {
		font-size: 16px;
	}
`
