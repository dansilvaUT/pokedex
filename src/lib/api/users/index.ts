import axios from 'axios';

interface LoginData {
	username: string;
	password: string;
}

interface RegisterData extends LoginData {
	email: string;
}

const apiUrl = '/api/auth/';

const registerUser = async (data: RegisterData) => {
	try {
		const response = await axios.post(`${apiUrl}register`, data);
		if (response.status === 201 && response.data) {
			return { status: response.status, message: 'User registered successfully' };
		}
	} catch (error) {
		console.error(error);
	}
};

const loginUser = async (data: LoginData) => {
	try {
		const response = await axios.post(`${apiUrl}login`, data);
		if (response.status === 200 && response.data) {
			return { status: response.status, data: response.data };
		}
	} catch (error) {
		console.error(error);
	}
};

const logoutUser = () => axios.post(`${apiUrl}logout`);

export { registerUser, loginUser, logoutUser };
