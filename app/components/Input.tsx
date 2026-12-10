import React, { InputHTMLAttributes } from "react";

const Input = ({ ...props }: InputHTMLAttributes<HTMLInputElement>) => {
	return (
		<input
			{...props}
			className="border border-gray-300 hover:border-gray-400 rounded-lg py-1 px-2"
		/>
	);
};

export default Input;
