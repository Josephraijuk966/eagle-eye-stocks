
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/auth_service.dart';

class Navbar extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final authService = Provider.of<AuthService>(context);
    final isLoggedIn = authService.isLoggedIn;
    final currentRoute = ModalRoute.of(context)?.settings.name;
    
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border(
          bottom: BorderSide(
            color: Colors.grey[200]!,
            width: 1,
          ),
        ),
      ),
      child: SafeArea(
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              // Logo
              InkWell(
                onTap: () => Navigator.pushNamed(context, '/'),
                child: Row(
                  children: [
                    Icon(
                      Icons.bar_chart,
                      size: 28,
                      color: Theme.of(context).primaryColor,
                    ),
                    SizedBox(width: 8),
                    Text(
                      'StockTrade',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                ),
              ),
              
              // Navigation links (shown only on larger screens)
              if (MediaQuery.of(context).size.width > 600)
                Expanded(
                  child: isLoggedIn
                      ? Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            _buildNavLink(context, '/dashboard', 'Dashboard'),
                            _buildNavLink(context, '/watchlist', 'Watchlist'),
                            _buildNavLink(context, '/portfolio', 'Portfolio'),
                            _buildNavLink(context, '/orders', 'Orders'),
                          ],
                        )
                      : SizedBox(),
                ),
              
              // Right side buttons
              if (MediaQuery.of(context).size.width > 600)
                Row(
                  children: isLoggedIn
                      ? [
                          IconButton(
                            icon: Icon(Icons.search),
                            onPressed: () {},
                          ),
                          IconButton(
                            icon: Icon(Icons.notifications_none),
                            onPressed: () {},
                          ),
                          PopupMenuButton<String>(
                            icon: Icon(Icons.person_outline),
                            onSelected: (value) {
                              if (value == 'logout') {
                                authService.logout();
                                Navigator.pushReplacementNamed(context, '/login');
                              }
                            },
                            itemBuilder: (BuildContext context) => [
                              PopupMenuItem<String>(
                                value: 'profile',
                                child: Text('Profile'),
                              ),
                              PopupMenuItem<String>(
                                value: 'settings',
                                child: Text('Settings'),
                              ),
                              PopupMenuItem<String>(
                                value: 'logout',
                                child: Text('Logout'),
                              ),
                            ],
                          ),
                        ]
                      : [
                          TextButton(
                            onPressed: () => Navigator.pushNamed(context, '/login'),
                            child: Text('Log in'),
                          ),
                          SizedBox(width: 8),
                          ElevatedButton(
                            onPressed: () => Navigator.pushNamed(context, '/signup'),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: Theme.of(context).primaryColor,
                              foregroundColor: Colors.white,
                            ),
                            child: Text('Sign up'),
                          ),
                        ],
                ),
              
              // Mobile menu button (shown only on smaller screens)
              if (MediaQuery.of(context).size.width <= 600)
                IconButton(
                  icon: Icon(Icons.menu),
                  onPressed: () {
                    _showMobileMenu(context, isLoggedIn);
                  },
                ),
            ],
          ),
        ),
      ),
    );
  }
  
  Widget _buildNavLink(BuildContext context, String route, String label) {
    final isActive = ModalRoute.of(context)?.settings.name == route;
    
    return InkWell(
      onTap: () => Navigator.pushNamed(context, route),
      child: Container(
        margin: EdgeInsets.symmetric(horizontal: 8),
        padding: EdgeInsets.symmetric(horizontal: 8, vertical: 16),
        decoration: BoxDecoration(
          border: Border(
            bottom: BorderSide(
              color: isActive
                  ? Theme.of(context).primaryColor
                  : Colors.transparent,
              width: 2,
            ),
          ),
        ),
        child: Text(
          label,
          style: TextStyle(
            color: isActive
                ? Colors.black
                : Colors.grey[600],
            fontWeight: isActive ? FontWeight.w500 : FontWeight.normal,
          ),
        ),
      ),
    );
  }
  
  void _showMobileMenu(BuildContext context, bool isLoggedIn) {
    showModalBottomSheet(
      context: context,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (context) {
        return SafeArea(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              if (isLoggedIn) ...[
                _buildMobileNavLink(context, '/dashboard', 'Dashboard'),
                _buildMobileNavLink(context, '/watchlist', 'Watchlist'),
                _buildMobileNavLink(context, '/portfolio', 'Portfolio'),
                _buildMobileNavLink(context, '/orders', 'Orders'),
                _buildMobileNavLink(context, '/profile', 'Profile'),
                InkWell(
                  onTap: () {
                    Provider.of<AuthService>(context, listen: false).logout();
                    Navigator.pushReplacementNamed(context, '/login');
                  },
                  child: Container(
                    width: double.infinity,
                    padding: EdgeInsets.symmetric(vertical: 16, horizontal: 24),
                    child: Text(
                      'Logout',
                      style: TextStyle(fontSize: 16),
                    ),
                  ),
                ),
              ] else ...[
                Padding(
                  padding: EdgeInsets.all(16),
                  child: Column(
                    children: [
                      SizedBox(
                        width: double.infinity,
                        child: OutlinedButton(
                          onPressed: () {
                            Navigator.pop(context);
                            Navigator.pushNamed(context, '/login');
                          },
                          style: OutlinedButton.styleFrom(
                            padding: EdgeInsets.symmetric(vertical: 12),
                          ),
                          child: Text('Log in'),
                        ),
                      ),
                      SizedBox(height: 8),
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton(
                          onPressed: () {
                            Navigator.pop(context);
                            Navigator.pushNamed(context, '/signup');
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Theme.of(context).primaryColor,
                            padding: EdgeInsets.symmetric(vertical: 12),
                          ),
                          child: Text('Sign up'),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ],
          ),
        );
      },
    );
  }
  
  Widget _buildMobileNavLink(BuildContext context, String route, String label) {
    final isActive = ModalRoute.of(context)?.settings.name == route;
    
    return InkWell(
      onTap: () {
        Navigator.pop(context);
        Navigator.pushNamed(context, route);
      },
      child: Container(
        width: double.infinity,
        padding: EdgeInsets.symmetric(vertical: 16, horizontal: 24),
        decoration: BoxDecoration(
          color: isActive ? Color(0xFF1E40AF).withOpacity(0.1) : null,
          border: Border(
            left: BorderSide(
              color: isActive
                  ? Theme.of(context).primaryColor
                  : Colors.transparent,
              width: 4,
            ),
          ),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 16,
            color: isActive
                ? Theme.of(context).primaryColor
                : Colors.grey[800],
          ),
        ),
      ),
    );
  }
}
