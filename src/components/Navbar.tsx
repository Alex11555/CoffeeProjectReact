import { MenuOutline, SearchOutline } from "react-ionicons";
import logo from "../assets/images/logo.svg";
import { navItems } from "../data";

const Navbar = () => {
	return (
		<div className="w-full flex flex-col">
			<div className="w-full flex items-center justify-between h-[73px] lg:px-[310px] px-5">
				<img
					src={logo}
					alt="logo"
				/>
				<div className="hidden lg:flex items-center gap-12">
					{navItems.map((item) => (
						<a
							href={item.path}
							key={item.title}
							className={`font-Source text-lg ${
								item.active ? "text-primary" : "text-secondary"
							}`}
						>
							{item.title}
						</a>
					))}
					<SearchOutline cssClasses={"cursor-pointer !text-secondary !fill-secondary"} />
				</div>
				<div className="block lg:hidden">
					<MenuOutline
						cssClasses={"cursor-pointer !text-secondary !fill-secondary"}
						width="35px"
						height="35px"
					/>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
